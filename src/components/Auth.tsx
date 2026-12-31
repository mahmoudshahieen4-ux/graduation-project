// ============================================================
// ملف: Auth.tsx (مكون المصادقة - نسخة محسّنة بالكامل)
// ============================================================

import React, { useState, useRef, useEffect } from "react";
import {
  User,
  Lock,
  Mail,
  User as UserIcon,
  Activity,
  Key,
  ChevronRight,
  Phone,
  ShieldCheck,
  Eye,
  EyeOff,
  CheckCircle,
} from "lucide-react";
import { z } from "zod"; // للتثبيت: npm install zod
import { UserRole, User as AppUser } from "../types";
import { api } from "../lib/api";

// ------------------- دوال الـ API -------------------
const API_BASE_ENV =
  typeof import.meta !== "undefined" && (import.meta as any)?.env?.VITE_API_BASE
    ? String((import.meta as any).env.VITE_API_BASE)
    : "";

const SPECIALTY_SUGGESTIONS = [
  "القلب والأوعية الدموية",
  "الصدر والرئة",
  "العظام",
  "المخ والأعصاب",
  "الجلدية",
  "الأشعة",
  "العيون",
  "الجهاز الهضمي",
  "الباطنة العامة"
];

// Fallback مهم لتجنب إرسال الطلبات إلى الـ SPA بدل الـ API
// (وهذا يسبب عادةً: Unexpected end of JSON input لأن الرد يكون HTML)
// Prefer relative URLs when possible (same-origin) to avoid mismatch between Vite/Next origins.
const API_BASE = API_BASE_ENV && API_BASE_ENV.trim() !== "" ? API_BASE_ENV : "";


// Use secure api client from lib/api.ts
async function apiRequest<T>(
  endpoint: string,
  method: "POST" = "POST",
  body: any,
  signal?: AbortSignal
): Promise<T> {
  const response = await api.post(endpoint, body, { signal, skipAuth: true });

  // قراءة النص أولاً لتحديد هل هو JSON أم HTML/صفحة
  const text = await response.text();

  // محاولة Parse JSON فقط عند وجود شكل JSON
  let data: any = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }

  if (!response.ok) {
    const serverError = data?.error;
    if (serverError) throw new Error(String(serverError));

    // إذا كان الرد HTML فهذا يعني أن الـ API غير صحيح/غير مشغول
    if (text && text.includes("<html")) {
      throw new Error(
        `الخادم لم يرجع JSON. تأكد أن الـ backend يعمل ويعرف مسار ${endpoint}.`
      );
    }

    throw new Error("حدث خطأ في الاتصال بالخادم.");
  }

  // For cookie-based auth endpoints, response body may be minimal (just user data, no token)
  // If data is null but response is ok, return empty object as fallback
  if (data === null) {
    // حتى لو response.ok=true لكن النص ليس JSON
    if (text && text.includes("<html")) {
      throw new Error(
        `الخادم لم يرجع JSON (HTML بدلًا منه). تأكد من تشغيل backend. (${endpoint})`
      );
    }
    // Return empty object for endpoints that don't return JSON body
    return {} as T;
  }

  return data as T;
}


// ------------------- دوال التحقق (Zod) -------------------
const loginSchema = z.object({
  email: z.string().email("البريد الإلكتروني غير صحيح"),
  password: z.string().min(10, "كلمة المرور يجب أن تكون 10 أحرف على الأقل"),
});


const registerSchema = z
  .object({
    name: z.string().min(2, "الاسم يجب أن يحتوي على حرفين على الأقل"),
    email: z.string().email("البريد الإلكتروني غير صحيح"),
    password: z.string().min(10, "كلمة المرور يجب أن تكون 10 أحرف على الأقل"),
    confirmPassword: z.string(),
    role: z.nativeEnum(UserRole),
    age: z.union([
      z.undefined(),
      z.coerce.number().int("العمر يجب أن يكون عدداً صحيحاً").min(1, "العمر غير صحيح").max(120, "العمر غير صحيح")
    ]),
    gender: z.string(),
    phone: z.string().optional(),
    specialty: z.string().optional(),
    specialtyLabel: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "كلمة المرور غير متطابقة",
    path: ["confirmPassword"],
  })
  .refine((data) => data.role !== UserRole.DOCTOR || (data.specialtyLabel?.trim() || data.specialty?.trim()), {
    message: "يرجى كتابة التخصص الطبي",
    path: ["specialty"],
  });

// ------------------- المكون الرئيسي -------------------
interface AuthProps {
  onLoginSuccess: (user: AppUser, token: string) => void;
}

export default function Auth({ onLoginSuccess }: AuthProps) {
  // ---------- الحالات ----------
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  // T2.9: Fetch demoEnabled from server config
  const [demoEnabled, setDemoEnabled] = useState(false);

  // حقول النموذج
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<UserRole>(UserRole.PATIENT);
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("ذكر");
  const [phone, setPhone] = useState("");
  const [specialty, setSpecialty] = useState("");

  // أخطاء الحقول (من Zod)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // إظهار/إخفاء كلمة المرور
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // إلغاء الطلبات
  const abortControllerRef = useRef<AbortController | null>(null);

  // ---------- مسح الحقول عند التبديل ----------
  const resetForm = () => {
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setName("");
    setAge("");
    setGender("ذكر");
    setPhone("");
    setSpecialty("");
    setFieldErrors({});
    setError(null);
    setSuccess(null);
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    resetForm();
  };

  // T2.9: Fetch demo enabled config on mount
  useEffect(() => {
    api.get("/api/config", { skipAuth: true })
      .then(res => res.json())
      .then(config => {
        setDemoEnabled(config.demoEnabled === true);
      })
      .catch(err => {
        console.error("Failed to fetch config:", err);
        setDemoEnabled(false);
      });
  }, []);

  // ---------- إلغاء الطلب عند فك التركيب ----------
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  // ---------- رسالة نجاح مؤقتة ----------
  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => setSuccess(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  // ---------- دوال تسجيل الدخول التجريبي (بنقرة واحدة) ----------
  const handleQuickLogin = async (role: UserRole) => {
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      // إلغاء أي طلب سابق
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const controller = new AbortController();
      abortControllerRef.current = controller;

      // نرسل فقط role إلى الخادم، وهو يعرف بيانات الحساب التجريبي
      // Cookie-based auth: server sets httpOnly cookie, response contains only user data
      const data = await apiRequest<{ user: AppUser }>(
        "/api/auth/demo",  // نقطة نهاية مخصصة للدخول التجريبي
        "POST",
        { role },
        controller.signal
      );
      // Pass empty string as token since we're using cookies now
      onLoginSuccess(data.user, "");
    } catch (err: any) {
      if (err.name === "AbortError") return;
      setError(err.message || "فشل تسجيل الدخول التجريبي");
    } finally {
      setLoading(false);
      abortControllerRef.current = null;
    }
  };

  // ---------- معالج الإرسال الرئيسي ----------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setFieldErrors({});

    // التحقق حسب الوضع
    let validationResult;
    if (isLogin) {
      validationResult = loginSchema.safeParse({ email, password });
    } else {
      validationResult = registerSchema.safeParse({
        name,
        email,
        password,
        confirmPassword,
        role,
        age: age ? Number(age) : undefined,
        gender,
        phone,
        specialty: role === UserRole.DOCTOR ? specialty : undefined,
        specialtyLabel: role === UserRole.DOCTOR ? specialty : undefined,
      });
    }

    if (!validationResult.success) {
      const errors: Record<string, string> = {};
      // ZodError في versions مختلفة قد لا تعرض property errors بنفس الاسم
      const zodErr: any = validationResult.error;
      const issues: Array<any> = Array.isArray(zodErr?.issues)
        ? zodErr.issues
        : Array.isArray(zodErr?.errors)
          ? zodErr.errors
          : [];

      for (const err of issues) {
        const path0 = err?.path?.[0];
        if (path0) errors[String(path0)] = String(err.message || "");
      }

      setFieldErrors(errors);
      return;
    }



    setLoading(true);

    try {
      // إلغاء أي طلب سابق
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const controller = new AbortController();
      abortControllerRef.current = controller;

      const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";
      const body = isLogin
        ? { email, password }
        : {
            name,
            email,
            password,
            role,
            age: Number(age),
            gender,
            phone,
            specialty: role === UserRole.DOCTOR ? specialty : undefined,
            specialtyLabel: role === UserRole.DOCTOR ? specialty : undefined,
          };

      // Cookie-based auth: server sets httpOnly cookie, response contains only user data
      const data = await apiRequest<{ user: AppUser }>(
        endpoint,
        "POST",
        body,
        controller.signal
      );

      if (!isLogin) {
        setSuccess("✅ تم إنشاء الحساب بنجاح! جارٍ تسجيل الدخول...");
      }
      // Pass empty string as token since we're using cookies now
      onLoginSuccess(data.user, "");
    } catch (err: any) {
      if (err.name === "AbortError") return;
      setError(err.message || "حدث خطأ غير متوقع");
    } finally {
      setLoading(false);
      abortControllerRef.current = null;
    }
  };

  // ---------- عرض الأخطاء ----------
  const renderFieldError = (field: string) => {
    return fieldErrors[field] ? (
      <p className="text-red-400 text-xs mt-1 mr-1">{fieldErrors[field]}</p>
    ) : null;
  };

  // ---------- واجهة المستخدم ----------
  return (
    <main
      className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-3 sm:p-6 relative overflow-hidden font-sans text-right"
      dir="rtl"
    >
      {/* خلفيات زخرفية محسّنة */}
      <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{animationDuration: '4s'}} />

      <div className="w-full max-w-[520px] bg-slate-900/95 backdrop-blur-xl border border-slate-800/60 rounded-3xl shadow-2xl overflow-hidden z-10 animate-scale-in">
        {/* رأس الصفحة المحسّن */}
        <div className="p-5 sm:p-7 border-b border-slate-800/50 text-center bg-gradient-to-b from-slate-900/80 to-slate-900/50 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-blue-500/5"></div>
          <div className="relative">
            <div className="inline-flex items-center justify-center p-4 bg-gradient-to-br from-teal-500/20 to-sky-500/20 rounded-2xl mb-4 shadow-lg border border-teal-500/30">
              <Activity className="w-10 h-10 text-teal-400 animate-pulse" style={{animationDuration: '2s'}} />
            </div>
            <h1 className="text-xl sm:text-2xl leading-relaxed font-black bg-gradient-to-l from-teal-400 via-sky-400 to-blue-400 bg-clip-text text-transparent mb-2">
              نظام التشخيص الطبي الذكي
            </h1>
            <p className="text-sm text-slate-400 font-semibold">
              منصة لمتابعة الفحوصات والتواصل بين المريض والطبيب
            </p>
          </div>
        </div>

        {/* حسابات تجريبية - بنقرة واحدة - محسّنة */}
        {/* T2.9: Show demo buttons only when demoEnabled is true */}
        {demoEnabled && (
          <div className="p-5 bg-slate-900/60 border-b border-slate-800/40 text-slate-300">
            <h2 className="text-xs font-bold text-slate-300 mb-3 mr-1 flex items-center gap-2">
              <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></span>
              دخول تجريبي فوري (بنقرة واحدة):
            </h2>
            <div className="grid grid-cols-3 gap-2.5">
              <button
                onClick={() => handleQuickLogin(UserRole.DOCTOR)}
                disabled={loading}
                className="flex items-center justify-center py-2.5 px-2 bg-teal-500/15 hover:bg-teal-500/25 border border-teal-500/40 hover:border-teal-400/60 text-teal-300 text-xs font-bold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-teal-500/20 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                دخول كطبيب 🩺
              </button>
              <button
                onClick={() => handleQuickLogin(UserRole.PATIENT)}
                disabled={loading}
                className="flex items-center justify-center py-2.5 px-2 bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/40 hover:border-sky-400/60 text-sky-300 text-xs font-bold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-sky-500/20 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                دخول كمريض 👤
              </button>
              <button
                onClick={() => handleQuickLogin(UserRole.ADMIN)}
                disabled={loading}
                className="flex items-center justify-center py-2.5 px-2 bg-violet-500/15 hover:bg-violet-500/25 border border-violet-500/40 hover:border-violet-400/60 text-violet-300 text-xs font-bold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-violet-500/20 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                دخول كمشرف ⚙️
              </button>
            </div>
          </div>
        )}

        {/* المحتوى الرئيسي */}
        <div className="p-6">
          {/* رسائل الخطأ والنجاح - محسّنة */}
          {error && (
            <div className="mb-4 p-4 bg-red-500/15 border border-red-500/40 rounded-2xl text-red-300 text-sm font-semibold flex items-start gap-3 animate-slide-in shadow-lg">
              <div className="w-5 h-5 rounded-full bg-red-500/30 flex items-center justify-center shrink-0 mt-0.5">
                ⚠️
              </div>
              <span className="flex-1">{error}</span>
            </div>
          )}
          {success && (
            <div className="mb-4 p-4 bg-emerald-500/15 border border-emerald-500/40 rounded-2xl text-emerald-300 text-sm font-semibold flex items-center gap-3 animate-slide-in shadow-lg">
              <CheckCircle className="w-5 h-5 shrink-0 animate-pulse" />
              <span className="flex-1">{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* حقل الاسم (للتسجيل فقط) */}
            {!isLogin && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">
                    الاسم الكامل <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="اسمك الثلاثي مع اللقب"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pr-10 pl-3 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-right"
                    />
                    <UserIcon className="absolute right-3 top-3 w-4.5 h-4.5 text-slate-500" />
                  </div>
                  {renderFieldError("name")}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      نوع المستخدم <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setRole(UserRole.PATIENT)}
                        className={`py-2.5 px-2 rounded-lg border text-xs font-bold transition ${
                          role === UserRole.PATIENT
                            ? "bg-sky-500/20 border-sky-400 text-sky-300"
                            : "bg-slate-950 border-slate-800 text-slate-400"
                        }`}
                      >
                        👤 مريض
                      </button>
                      <button
                        type="button"
                        onClick={() => setRole(UserRole.DOCTOR)}
                        className={`py-2.5 px-2 rounded-lg border text-xs font-bold transition ${
                          role === UserRole.DOCTOR
                            ? "bg-teal-500/20 border-teal-400 text-teal-300"
                            : "bg-slate-950 border-slate-800 text-slate-400"
                        }`}
                      >
                        🩺 دكتور
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      صلاحية الحساب
                    </label>
                    <div className="w-full bg-slate-950 border border-slate-800/80 text-slate-400 rounded-lg py-2.5 px-3 text-xs flex items-center justify-center gap-1">
                      <ShieldCheck className="w-4 h-4 text-teal-400" />
                      <span>ثقة تأكيدية مفعلة</span>
                    </div>
                  </div>
                </div>

                {role === UserRole.DOCTOR ? (
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      التخصص الطبي الدقيق <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      list="doctor-specialty-suggestions"
                      required={role === UserRole.DOCTOR}
                      value={specialty}
                      onChange={(e) => setSpecialty(e.target.value)}
                      placeholder="اكتب تخصصك أو اختر من الاقتراحات"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 text-right"
                    />
                    <datalist id="doctor-specialty-suggestions">
                      {SPECIALTY_SUGGESTIONS.map((label) => (
                        <option key={label} value={label} />
                      ))}
                    </datalist>
                    {renderFieldError("specialty")}
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">
                        العمر <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        required
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        placeholder="24"
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 text-center"
                      />
                      {renderFieldError("age")}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">
                        الجنس <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 text-right"
                      >
                        <option value="ذكر">ذكر</option>
                        <option value="أنثى">أنثى</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">
                        الهاتف
                      </label>
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="010..."
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 px-3 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 text-center"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* البريد الإلكتروني */}
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">
                البريد الإلكتروني <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@medical.ai"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pr-10 pl-3 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-right"
                />
                <Mail className="absolute right-3 top-3 w-4.5 h-4.5 text-slate-500" />
              </div>
              {renderFieldError("email")}
            </div>

            {/* كلمة المرور */}
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">
                كلمة المرور <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pr-10 pl-10 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-right"
                />
                <Lock className="absolute right-3 top-3 w-4.5 h-4.5 text-slate-500" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
                  className="absolute left-3 top-2.5 text-slate-500 hover:text-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2 focus:ring-offset-slate-900"
                >
                  {showPassword ? (
                    <EyeOff className="w-4.5 h-4.5" />
                  ) : (
                    <Eye className="w-4.5 h-4.5" />
                  )}
                </button>
              </div>
              {renderFieldError("password")}
            </div>

            {/* تأكيد كلمة المرور (للتسجيل) */}
            {!isLogin && (
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  تأكيد كلمة المرور <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2.5 pr-10 pl-10 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent text-right"
                  />
                  <Lock className="absolute right-3 top-3 w-4.5 h-4.5 text-slate-500" />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={showConfirmPassword ? "إخفاء تأكيد كلمة المرور" : "إظهار تأكيد كلمة المرور"}
                    className="absolute left-3 top-2.5 text-slate-500 hover:text-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2 focus:ring-offset-slate-900"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4.5 h-4.5" />
                    ) : (
                      <Eye className="w-4.5 h-4.5" />
                    )}
                  </button>
                </div>
                {renderFieldError("confirmPassword")}
              </div>
            )}

            {/* زر الإرسال المحسّن */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-gradient-to-r from-teal-500 via-sky-500 to-blue-500 hover:from-teal-600 hover:via-sky-600 hover:to-blue-600 text-white font-black rounded-2xl text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2 focus:ring-offset-slate-900 group flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-2xl hover:shadow-teal-500/30 hover:-translate-y-0.5"
            >
              {loading ? (
                <>
                  <Activity className="w-5 h-5 animate-spin" />
                  <span>برجاء الانتظار... جاري المصادقة</span>
                </>
              ) : (
                <>
                  <span>
                    {isLogin ? "تسجيل الدخول للنظام" : "تهيئة وإنشاء الحساب الطبي"}
                  </span>
                  <ChevronRight className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* رابط التبديل المحسّن */}
          <div className="mt-7 text-center text-xs">
            <button
              type="button"
              onClick={toggleMode}
              className="text-teal-400 hover:text-teal-300 font-bold focus:outline-none transition-colors hover:underline decoration-2 underline-offset-4"
            >
              {isLogin
                ? "لا تملك حسابًا معتمدًا؟ اضغط هنا لإنشاء حساب مريض أو طبيب جديد"
                : "تمتلك حسابًا بالفعل؟ سجل الدخول الآن مباشرة"}
            </button>
          </div>
        </div>

        {/* تذييل محسّن */}
        <div className="p-5 border-t border-slate-800/50 text-center bg-gradient-to-t from-slate-900/60 to-slate-900/30 text-xs">
          <p className="text-slate-500 font-medium">
            نتائج التحليل أولية وتحتاج إلى مراجعة الطبيب
          </p>
          <a href="/privacy" className="mt-2 inline-block font-bold text-sky-300 underline underline-offset-4 hover:text-sky-200">
            سياسة الخصوصية والبيانات
          </a>
        </div>
      </div>
    </main>
  );
}
