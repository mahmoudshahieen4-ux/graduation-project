import { useState, useEffect, lazy, Suspense } from "react";
import { User, UserRole } from "./types";
import { getSocket } from "./lib/socket";
import { api } from "./lib/api";
const Auth = lazy(() => import("./components/Auth"));
const DoctorDashboard = lazy(() => import("./components/DoctorDashboard"));
const PatientView = lazy(() => import("./components/PatientView"));
const AdminPanel = lazy(() => import("./components/AdminPanel"));
const PrivacyPolicy = lazy(() => import("./components/PrivacyPolicy"));
import { Activity, LogOut, User as UserIcon, ShieldAlert, Sparkles, Stethoscope } from "lucide-react";

export default function App() {
  if (window.location.pathname === "/privacy") {
    return (
      <Suspense fallback={<div className="min-h-screen" />}>
        <PrivacyPolicy />
      </Suspense>
    );
  }
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"dashboard">("dashboard");
  const [apiError, setApiError] = useState<string | null>(null);
  const [isRestoringSession, setIsRestoringSession] = useState(true);

  // Define handleLogout first so it can be used in useEffect
  const handleLogout = async () => {
    try {
      // Call logout endpoint to clear httpOnly cookies
      await api.post("/api/auth/logout", {}, { skipAuth: true });
    } catch (error) {
      console.error("Logout request failed:", error);
    }
    
    setUser(null);
    setToken(null);
    // Clear any remaining localStorage data
    localStorage.removeItem("med_user");
    localStorage.removeItem("med_token");
  };

  useEffect(() => {
    const handleApiError = (event: Event) => {
      const detail = (event as CustomEvent<{ status: number; message: string }>).detail;
      setApiError(detail.message);
      if (detail.status === 401) {
        setUser(null);
        setToken(null);
        localStorage.removeItem("med_user");
        localStorage.removeItem("med_token");
      }
    };
    window.addEventListener("app:api-error", handleApiError);
    return () => window.removeEventListener("app:api-error", handleApiError);
  }, []);

  // Load existing session on boot - with cookie-based auth, verify session via /api/auth/me
  useEffect(() => {
    const savedUser = localStorage.getItem("med_user");
    
    // Try to restore session from cookie by calling /api/auth/me
    api.get("/api/auth/me")
      .then(async response => {
        if (response.status === 401) {
          // No valid session - clear any stale localStorage and stay on login page
          console.log("No active session, please login");
          localStorage.removeItem("med_user");
          localStorage.removeItem("med_token");
          setUser(null);
          setToken(null);
          return;
        }
        if (!response.ok) {
          console.warn("Could not verify session");
          // If we have saved user but can't verify, try to use saved data for offline mode
          if (savedUser) {
            try {
              const parsedUser = JSON.parse(savedUser) as User;
              setUser(parsedUser);
              setToken("cookie-based"); // Placeholder to indicate logged in state
            } catch (err) {
              console.error("Invalid saved session data:", err);
              localStorage.removeItem("med_user");
            }
          }
          return;
        }
        
        // Valid session exists - restore user from server response
        const currentUser = await response.json() as User;
        setUser(currentUser);
        setToken("cookie-based"); // Placeholder to indicate logged in state
        localStorage.setItem("med_user", JSON.stringify(currentUser));
      })
      .catch(error => {
        console.error("Could not verify session on boot:", error);
        // Try to use saved user data for offline/demo mode
        if (savedUser) {
          try {
            const parsedUser = JSON.parse(savedUser) as User;
            setUser(parsedUser);
            setToken("cookie-based");
          } catch (err) {
            console.error("Invalid saved session data:", err);
            localStorage.removeItem("med_user");
          }
        }
      })
      .finally(() => setIsRestoringSession(false));
  }, []);

  useEffect(() => {
    if (!user || user.role !== UserRole.DOCTOR || !token) return;
    const socket = getSocket();
    const refreshDoctorProfile = async () => {
      try {
        const response = await api.get("/api/auth/me");
        if (!response.ok) throw new Error("تعذر تحديث حالة اعتماد الطبيب.");
        const currentUser = await response.json() as User;
        setUser(currentUser);
        localStorage.setItem("med_user", JSON.stringify(currentUser));
      } catch (error) {
        console.error("Could not refresh doctor approval status:", error);
      }
    };
    socket.on("verification_status", refreshDoctorProfile);
    return () => {
      socket.off("verification_status", refreshDoctorProfile);
    };
  }, [token, user]);

  const handleLoginSuccess = (newUser: User, newToken: string) => {
    setUser(newUser);
    setToken("cookie-based"); // Placeholder to indicate logged in state
    localStorage.setItem("med_user", JSON.stringify(newUser));
    // Don't store token in localStorage anymore - it's in httpOnly cookie
    
    setActiveTab("dashboard");
  };

  if (isRestoringSession) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50" role="status" aria-live="polite">
        <Activity className="w-8 h-8 text-blue-700 animate-spin" aria-hidden="true" />
        <span className="sr-only">جارٍ استعادة الجلسة...</span>
      </div>
    );
  }

  if (!user) {
    return (
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-teal-50 relative overflow-hidden">
          {/* Animated background elements */}
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
          
          <div className="text-center relative z-10">
            <div className="relative inline-block mb-6">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-teal-500 rounded-3xl blur-2xl opacity-40 animate-pulse"></div>
              <div className="relative w-20 h-20 mx-auto bg-gradient-to-br from-blue-500 to-teal-500 rounded-3xl flex items-center justify-center shadow-2xl animate-glow">
                <Activity className="w-10 h-10 text-white animate-spin" style={{animationDuration: '2s'}} />
              </div>
            </div>
            <p className="text-slate-700 font-bold text-lg mb-2">جارٍ تحميل النظام الطبي...</p>
            <p className="text-slate-500 text-sm mb-6">يتم الآن تجهيز واجهة التشخيص الذكي</p>
            <div className="flex gap-2 justify-center">
              <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce shadow-lg" style={{animationDelay: '0ms'}}></div>
              <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce shadow-lg" style={{animationDelay: '150ms'}}></div>
              <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce shadow-lg" style={{animationDelay: '300ms'}}></div>
            </div>
          </div>
        </div>
      }>
        <Auth onLoginSuccess={handleLoginSuccess} />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen relative text-slate-800 flex flex-col font-sans selection:bg-blue-500/10 selection:text-blue-600 animate-fade-in overflow-hidden" dir="rtl">
      
      {/* Stunning Animated Background - Medical Gradient Mesh */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-white to-teal-50/80"></div>
        
        {/* Animated gradient orbs */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-blue-400/30 to-transparent rounded-full mix-blend-multiply filter blur-3xl animate-float-slow"></div>
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-teal-400/30 to-transparent rounded-full mix-blend-multiply filter blur-3xl animate-float-slow" style={{animationDelay: '1s', animationDuration: '5s'}}></div>
        <div className="absolute bottom-1/4 left-1/3 w-[550px] h-[550px] bg-gradient-to-br from-purple-400/20 to-transparent rounded-full mix-blend-multiply filter blur-3xl animate-float-slow" style={{animationDelay: '2s', animationDuration: '6s'}}></div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzk0YTNiOCIgc3Ryb2tlLXdpZHRoPSIwLjUiIG9wYWNpdHk9IjAuMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-40"></div>
      </div>
      
      {/* GLOBAL Header Navigation: Stunning Glass Morphism */}
      <header className="glass sticky top-0 z-40 px-3 sm:px-4 py-2.5 sm:py-3.5 card-shadow-xl border-b border-white/40 backdrop-blur-2xl animate-slide-down-fade">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Logo brand - Enhanced */}
          <div className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity"></div>
              <div className="relative w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <Stethoscope className="w-7 h-7 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-base font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600 tracking-tight leading-none">
                نظام التشخيص الطبي الذكـي
              </h1>
              <span className="text-[11px] text-slate-500 font-semibold tracking-wide mt-0.5 block">Intelligent Medical Diagnostic System</span>
            </div>
          </div>

          {/* Nav pills for Doctors to switch views: Modern Tabs */}
          {user.role === UserRole.DOCTOR && (
            <div className="hidden sm:flex items-center glass-blue p-1.5 rounded-2xl text-xs gap-1 shadow-md">
              <button
                onClick={() => setActiveTab("dashboard")}
                className={`px-6 py-2.5 rounded-xl font-bold transition-all duration-300 cursor-pointer ${
                  activeTab === "dashboard"
                    ? "bg-gradient-to-r from-blue-500 to-teal-500 text-white shadow-lg shadow-blue-500/30 transform scale-105"
                    : "text-slate-600 hover:text-blue-600 hover:bg-white/60"
                }`}
              >
                لوحة المتابعة الطبية
              </button>
            </div>
          )}

          {/* Profile card & Logout - Enhanced */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2.5 glass px-4 py-2.5 rounded-2xl card-shadow-md hover:card-shadow-lg transition-all group cursor-pointer">
              <div className="relative">
                <img
                  src={user.avatarUrl || "/default-avatar.svg"}
                  className="w-9 h-9 rounded-full object-cover shrink-0 border-2 border-blue-100 shadow-md group-hover:border-blue-300 transition-colors"
                  alt={user.name}
                />
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></div>
              </div>
              <div className="text-right hidden sm:block">
                <span className="text-xs font-extrabold text-slate-800 block leading-none group-hover:text-blue-600 transition-colors">{user.name}</span>
                <span className="text-[10px] text-slate-500 font-semibold block mt-1">
                  {user.role === UserRole.DOCTOR ? user.specialty : user.role === UserRole.ADMIN ? "مدير النظام" : "حساب مريض"}
                </span>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="p-3 bg-gradient-to-br from-rose-500 to-red-500 hover:from-rose-600 hover:to-red-600 text-white rounded-2xl transition-all duration-300 cursor-pointer shadow-md hover:shadow-lg transform hover:scale-110 hover:-rotate-3 btn-hover-lift"
              title="خروج من الحساب"
              aria-label="خروج من الحساب"
            >
              <LogOut className="w-5 h-5 scale-x-[-1]" />
            </button>
          </div>

        </div>
      </header>

      {/* MOBILE Tabs Navigation (Doctors only) */}
      {user.role === UserRole.DOCTOR && (
        <div className="sm:hidden bg-white border-b border-slate-200 text-center text-xs">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`py-3.5 font-bold transition-all border-b-2 ${
              activeTab === "dashboard" ? "border-blue-600 text-blue-600 bg-blue-50/20" : "border-transparent text-slate-500"
            }`}
          >
            لوحة المتابعة والطبيب
          </button>
        </div>
      )}

      {/* Main Container Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-5 md:p-6 pb-16 sm:pb-20">
        {apiError && (
          <div
            role="alert"
            className="mb-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-bold text-rose-700 flex items-center justify-between"
          >
            <span>{apiError}</span>
            <button
              type="button"
              onClick={() => setApiError(null)}
              className="rounded-lg px-2 py-1 text-rose-500 hover:bg-rose-100"
              aria-label="إغلاق رسالة الخطأ"
            >
              ×
            </button>
          </div>
        )}
        
        {/* Render View depending on active accounts */}
        <Suspense fallback={<div className="min-h-[400px] flex items-center justify-center text-slate-500">جارٍ تحميل المحتوى...</div>}>
          {user.role === UserRole.PATIENT ? (
            <PatientView user={user} onLogout={handleLogout} />
          ) : user.role === UserRole.ADMIN ? (
            <AdminPanel user={user} />
          ) : (
            <DoctorDashboard user={user} />
          )}
        </Suspense>

      </main>

      {/* Enhanced Sticky Bottom Footer */}
      <footer className="p-6 border-t border-blue-100/50 text-center glass relative z-30 card-shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-slate-600 text-[11px] font-sans">
          <span className="font-semibold flex items-center gap-2">
            مشروع تخرج — نظام متابعة الفحوصات الطبية
            <span className="text-slate-400">•</span>
            تطوير محمد حازم © 2026
          </span>
          <span className="flex items-center gap-2 glass-blue px-4 py-2 rounded-full border border-blue-200 font-bold shadow-sm hover:shadow-md transition-all">
            <Sparkles className="w-4 h-4 text-blue-500 animate-pulse" />
            <span className="text-blue-700">نتائج أولية بمساعدة الذكاء الاصطناعي وتحتاج مراجعة الطبيب</span>
          </span>
        </div>
      </footer>

    </div>
  );
}
