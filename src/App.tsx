import { useState, useEffect, lazy, Suspense } from "react";
import { User, UserRole } from "./types";
import { getSocket, setSocketAuthToken } from "./lib/socket";
import { api } from "./lib/api";
const Auth = lazy(() => import("./components/Auth"));
const DoctorDashboard = lazy(() => import("./components/DoctorDashboard"));
const PatientView = lazy(() => import("./components/PatientView"));
const AdminPanel = lazy(() => import("./components/AdminPanel"));
import { Activity, LogOut, User as UserIcon, ShieldAlert, Sparkles, Stethoscope } from "lucide-react";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"dashboard">("dashboard");

  // Define handleLogout first so it can be used in useEffect
  const handleLogout = () => {
    setSocketAuthToken(null);
    setUser(null);
    setToken(null);
    localStorage.clear();
  };

  // Load existing session on boot
  useEffect(() => {
    const savedUser = localStorage.getItem("med_user");
    const savedToken = localStorage.getItem("med_token");
    if (savedUser && savedToken) {
      try {
        const parsedUser = JSON.parse(savedUser) as User;
        setUser(parsedUser);
        setToken(savedToken);
        setSocketAuthToken(savedToken); // T2.9: Set socket token on load
        
        // Verify token is still valid
        api.get("/api/auth/me")
          .then(async response => {
            if (response.status === 401) {
              // Token expired or invalid - clear and stay on login page
              console.log("Session expired, please login again");
              localStorage.clear();
              setUser(null);
              setToken(null);
              setSocketAuthToken(null);
              return;
            }
            if (!response.ok) {
              console.warn("Could not verify session");
              return;
            }
            const currentUser = await response.json() as User;
            setUser(currentUser);
            localStorage.setItem("med_user", JSON.stringify(currentUser));
          })
          .catch(error => {
            console.error("Could not refresh the signed-in user profile:", error);
            // Keep the saved user for offline/demo mode
          });
      } catch (err) {
        console.error("Invalid saved session data:", err);
        localStorage.clear();
      }
    }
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
    setToken(newToken);
    localStorage.setItem("med_user", JSON.stringify(newUser));
    localStorage.setItem("med_token", newToken);
    setSocketAuthToken(newToken);
    
    setActiveTab("dashboard");
  };

  if (!user) {
    return (
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-teal-50">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center animate-pulse">
              <Activity className="w-8 h-8 text-white" />
            </div>
            <p className="text-slate-600 font-semibold">جارٍ تحميل النظام...</p>
            <div className="mt-4 flex gap-2 justify-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
            </div>
          </div>
        </div>
      }>
        <Auth onLoginSuccess={handleLoginSuccess} />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50 text-slate-800 flex flex-col font-sans selection:bg-blue-500/10 selection:text-blue-600 animate-fade-in" dir="rtl">
      
      {/* GLOBAL Header Navigation: Modern Glass Morphism */}
      <header className="glass sticky top-0 z-40 px-4 py-3 shadow-lg border-b border-white/20">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Logo brand */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform">
              <Stethoscope className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-base font-extrabold text-slate-800 tracking-tight leading-none">
                نظام التشخيص الطبي الذكـي
              </h1>
              <span className="text-[11px] text-slate-500 font-medium tracking-wide mt-0.5 block">Intelligent Medical Diagnostic System</span>
            </div>
          </div>

          {/* Nav pills for Doctors to switch views: Modern Tabs */}
          {user.role === UserRole.DOCTOR && (
            <div className="hidden sm:flex items-center glass-dark p-1.5 rounded-xl text-xs gap-1">
              <button
                onClick={() => setActiveTab("dashboard")}
                className={`px-5 py-2 rounded-lg font-bold transition-all duration-300 cursor-pointer ${
                  activeTab === "dashboard"
                    ? "bg-gradient-to-r from-blue-500 to-teal-500 text-white shadow-lg"
                    : "text-slate-300 hover:text-white hover:bg-white/10"
                }`}
              >
                لوحة المتابعة الطبية
              </button>
            </div>
          )}

          {/* Profile card & Logout */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2.5 glass px-4 py-2 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <img
                src={user.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=60&auto=format&fit=crop"}
                className="w-8 h-8 rounded-full object-cover shrink-0 border-2 border-white shadow-md"
                alt={user.name}
              />
              <div className="text-right hidden sm:block">
                <span className="text-xs font-bold text-slate-800 block leading-none">{user.name}</span>
                <span className="text-[10px] text-slate-500 font-bold block mt-1">
                  {user.role === UserRole.DOCTOR ? user.specialty : user.role === UserRole.ADMIN ? "مدير النظام" : "حساب مريض"}
                </span>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="p-3 bg-gradient-to-br from-rose-500 to-red-500 hover:from-rose-600 hover:to-red-600 text-white rounded-xl transition-all duration-300 cursor-pointer shadow-md hover:shadow-lg transform hover:scale-105"
              title="خروج من الحساب"
            >
              <LogOut className="w-4.5 h-4.5 scale-x-[-1]" />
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
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 pb-20">
        
        {/* Render View depending on active accounts */}
        <Suspense fallback={<div className="min-h-[400px] flex items-center justify-center text-slate-500">جارٍ تحميل المحتوى...</div>}>
          {user.role === UserRole.PATIENT ? (
            <PatientView user={user} />
          ) : user.role === UserRole.ADMIN ? (
            <AdminPanel user={user} />
          ) : (
            <DoctorDashboard user={user} />
          )}
        </Suspense>

      </main>

      {/* Sticky Bottom Graduation Badge footer */}
      <footer className="p-5 border-t border-slate-200 text-center bg-white/80 text-xs text-slate-500 relative z-30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-slate-500 text-[11px] font-sans">
          <span className="font-medium">نظام التشخيص الطبي المتقدم بمستوى تخرج فائق • تطوير محمد حازم © 2026</span>
          <span className="flex items-center gap-1.5 bg-blue-50 text-blue-600 px-3 py-1 rounded-full border border-blue-100 font-bold">
            <Sparkles className="w-3.5 h-3.5 text-blue-500" />
            <span>مدعوم بنماذج الاستنتاج والذكاء الاصطناعي الفوري Gemini Flash</span>
          </span>
        </div>
      </footer>

    </div>
  );
}
