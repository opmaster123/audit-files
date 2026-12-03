import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  LogIn,
  LogOut,
  Mail,
  Phone,
  User,
  UserPlus,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

interface AuthPageProps {
  defaultMode?: "login" | "register";
}

export default function AuthPage({ defaultMode = "login" }: AuthPageProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { user, login, register, logout } = useAuth();

  const initialMode = (() => {
    const q = searchParams.get("mode");
    if (q === "register" || q === "login") return q;
    return defaultMode;
  })();

  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  // Login fields
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Register fields (all obligatory)
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const q = searchParams.get("mode");
    if (q === "register" || q === "login") {
      setMode(q);
    } else {
      setMode(defaultMode);
    }
    setError(null);
  }, [defaultMode, searchParams]);

  const redirectTo =
    (location.state as { from?: string } | null)?.from || "/";

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login({
        email: loginEmail.trim(),
        password: loginPassword,
      });
      toast.success("تم تسجيل الدخول بنجاح");
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "تعذر تسجيل الدخول، يرجى التحقق من البيانات",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !email.trim() ||
      !phoneNumber.trim() ||
      !jobTitle.trim() ||
      !password
    ) {
      setError("يرجى تعبئة جميع الحقول المطلوبة");
      return;
    }

    setSubmitting(true);
    try {
      await register({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        phoneNumber: phoneNumber.trim(),
        jobTitle: jobTitle.trim(),
        password,
      });
      toast.success("تم إنشاء الحساب وتسجيل الدخول بنجاح");
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "تعذر إنشاء الحساب، يرجى المحاولة مرة أخرى",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    toast.success("تم تسجيل الخروج بنجاح");
  };

  return (
    <div
      className="min-h-screen bg-background flex flex-col font-sans text-right"
      dir="rtl"
    >
      {/* Top Bar */}
      <header className="w-full border-b border-border bg-card/90 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl border border-primary/25 bg-card p-1 flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform">
              <img
                src="/logo-pic-nobg.webp"
                alt="شعار خُطى"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="text-right leading-tight">
              <span className="text-lg font-black text-foreground font-serif block">
                خُطى
              </span>
              <span className="text-[11px] font-bold text-muted-foreground">
                المعرفة التي تدعم قراراتك
              </span>
            </div>
          </button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => navigate("/")}
            className="rounded-xl text-xs font-bold gap-1.5 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            <span>العودة للرئيسية</span>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-8 sm:py-12">
        <div className="w-full max-w-lg rounded-3xl border border-border bg-card shadow-xl overflow-hidden">
          {/* Card Header */}
          <div className="bg-emerald-600 text-white px-6 py-6 text-center space-y-1.5">
            <h1 className="text-xl sm:text-2xl font-black">
              {user
                ? `مرحباً، ${user.firstName}`
                : mode === "login"
                  ? "تسجيل الدخول"
                  : "إنشاء حساب جديد"}
            </h1>
            <p className="text-xs sm:text-sm text-emerald-50 font-medium">
              {user
                ? "أنت مسجل الدخول حالياً في منصة خُطى"
                : mode === "login"
                  ? "سجّل دخولك للوصول إلى جميع مزايا منصة خُطى وتحميل الحزم"
                  : "أكمل البيانات المطلوبة لإنشاء حسابك في منصة خُطى"}
            </p>
          </div>

          <div className="p-6 sm:p-8 space-y-5">
            {user ? (
              <div className="space-y-4 text-center">
                <div className="p-4 rounded-2xl bg-accent/60 border border-primary/20 space-y-1">
                  <div className="text-base font-black text-foreground">
                    {user.firstName} {user.lastName}
                  </div>
                  <div className="text-xs font-bold text-primary">
                    {user.jobTitle}
                  </div>
                  <div
                    className="text-xs text-muted-foreground font-mono"
                    dir="ltr"
                  >
                    {user.email}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <Button
                    type="button"
                    onClick={() => navigate("/")}
                    className="flex-1 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-sm h-11 cursor-pointer"
                  >
                    الانتقال للرئيسية
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleLogout}
                    className="flex-1 rounded-xl font-bold text-sm h-11 gap-2 border-destructive/30 text-destructive hover:bg-destructive/10 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>تسجيل الخروج</span>
                  </Button>
                </div>
              </div>
            ) : (
              <>
                {/* Mode Switcher */}
                <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-secondary border border-border">
                  <button
                    type="button"
                    onClick={() => {
                      setMode("login");
                      setError(null);
                    }}
                    className={cn(
                      "py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer",
                      mode === "login"
                        ? "bg-emerald-500 text-white shadow-sm"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <LogIn className="w-4 h-4" />
                    <span>تسجيل الدخول</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMode("register");
                      setError(null);
                    }}
                    className={cn(
                      "py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center justify-center gap-1.5 cursor-pointer",
                      mode === "register"
                        ? "bg-emerald-500 text-white shadow-sm"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>إنشاء حساب</span>
                  </button>
                </div>

                {/* Error Banner */}
                {error && (
                  <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-destructive/10 border border-destructive/30 text-destructive text-xs sm:text-sm font-bold">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                {mode === "login" ? (
                  <form onSubmit={handleLoginSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="login-email" className="text-xs font-black">
                        البريد الإلكتروني <span className="text-destructive">*</span>
                      </Label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-muted-foreground absolute right-3 top-1/2 -translate-y-1/2" />
                        <Input
                          id="login-email"
                          type="email"
                          dir="ltr"
                          required
                          autoComplete="email"
                          placeholder="name@example.com"
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          className="pr-9 h-11 rounded-xl text-right"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label
                        htmlFor="login-password"
                        className="text-xs font-black"
                      >
                        كلمة المرور <span className="text-destructive">*</span>
                      </Label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-muted-foreground absolute right-3 top-1/2 -translate-y-1/2" />
                        <Input
                          id="login-password"
                          type={showPassword ? "text" : "password"}
                          dir="ltr"
                          required
                          autoComplete="current-password"
                          placeholder="••••••••"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          className="pr-9 pl-10 h-11 rounded-xl text-right"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          aria-label={
                            showPassword
                              ? "إخفاء كلمة المرور"
                              : "إظهار كلمة المرور"
                          }
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      disabled={submitting}
                      className="w-full h-11 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-sm gap-2 cursor-pointer"
                    >
                      {submitting ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <LogIn className="w-4 h-4" />
                      )}
                      <span>
                        {submitting ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
                      </span>
                    </Button>
                  </form>
                ) : (
                  <form onSubmit={handleRegisterSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="space-y-1.5">
                        <Label
                          htmlFor="reg-firstName"
                          className="text-xs font-black"
                        >
                          الاسم الأول <span className="text-destructive">*</span>
                        </Label>
                        <div className="relative">
                          <User className="w-4 h-4 text-muted-foreground absolute right-3 top-1/2 -translate-y-1/2" />
                          <Input
                            id="reg-firstName"
                            type="text"
                            required
                            autoComplete="given-name"
                            placeholder="محمد"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            className="pr-9 h-11 rounded-xl"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <Label
                          htmlFor="reg-lastName"
                          className="text-xs font-black"
                        >
                          اسم العائلة <span className="text-destructive">*</span>
                        </Label>
                        <div className="relative">
                          <User className="w-4 h-4 text-muted-foreground absolute right-3 top-1/2 -translate-y-1/2" />
                          <Input
                            id="reg-lastName"
                            type="text"
                            required
                            autoComplete="family-name"
                            placeholder="علي"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            className="pr-9 h-11 rounded-xl"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="reg-email" className="text-xs font-black">
                        البريد الإلكتروني <span className="text-destructive">*</span>
                      </Label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-muted-foreground absolute right-3 top-1/2 -translate-y-1/2" />
                        <Input
                          id="reg-email"
                          type="email"
                          dir="ltr"
                          required
                          autoComplete="email"
                          placeholder="name@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pr-9 h-11 rounded-xl text-right"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label
                        htmlFor="reg-phoneNumber"
                        className="text-xs font-black"
                      >
                        رقم الهاتف <span className="text-destructive">*</span>
                      </Label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-muted-foreground absolute right-3 top-1/2 -translate-y-1/2" />
                        <Input
                          id="reg-phoneNumber"
                          type="tel"
                          dir="ltr"
                          required
                          autoComplete="tel"
                          placeholder="+966500000000"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          className="pr-9 h-11 rounded-xl text-right"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label
                        htmlFor="reg-jobTitle"
                        className="text-xs font-black"
                      >
                        المسمى الوظيفي <span className="text-destructive">*</span>
                      </Label>
                      <div className="relative">
                        <Briefcase className="w-4 h-4 text-muted-foreground absolute right-3 top-1/2 -translate-y-1/2" />
                        <Input
                          id="reg-jobTitle"
                          type="text"
                          required
                          autoComplete="organization-title"
                          placeholder="مراجع داخلي"
                          value={jobTitle}
                          onChange={(e) => setJobTitle(e.target.value)}
                          className="pr-9 h-11 rounded-xl"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label
                        htmlFor="reg-password"
                        className="text-xs font-black"
                      >
                        كلمة المرور <span className="text-destructive">*</span>
                      </Label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-muted-foreground absolute right-3 top-1/2 -translate-y-1/2" />
                        <Input
                          id="reg-password"
                          type={showPassword ? "text" : "password"}
                          dir="ltr"
                          required
                          minLength={6}
                          autoComplete="new-password"
                          placeholder="6 أحرف على الأقل"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="pr-9 pl-10 h-11 rounded-xl text-right"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          aria-label={
                            showPassword
                              ? "إخفاء كلمة المرور"
                              : "إظهار كلمة المرور"
                          }
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <Button
                      type="submit"
                      disabled={submitting}
                      className="w-full h-11 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-sm gap-2 cursor-pointer"
                    >
                      {submitting ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <UserPlus className="w-4 h-4" />
                      )}
                      <span>
                        {submitting ? "جاري إنشاء الحساب..." : "إنشاء الحساب"}
                      </span>
                    </Button>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
