import { useState } from "react";

export default function Login() {
  const params = new URLSearchParams(window.location.search);
  const roleParam = params.get("role");
  // three variants from design: general | job-seeker | employer
  const variant =
    roleParam === "job-seeker"
      ? "job-seeker"
      : roleParam === "employer"
        ? "employer"
        : "general";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");

  const titles = {
    general: { h1: "Welcome back!", sub: "Sign in to your CareerConnect account" },
    "job-seeker": { h1: "Welcome Job Seeker", sub: "Sign in to explore jobs and manage applications" },
    employer: { h1: "Welcome Company Enterprise", sub: "Sign in to post jobs and review candidates" },
  };

  const copy = titles[variant];

  const validate = () => {
    const e = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email address.";
    if (password.length < 8) e.password = "Password must be at least 8 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const label =
      variant === "job-seeker"
        ? "Job Seeker"
        : variant === "employer"
          ? "Company / Enterprise"
          : "member";
    setNotice(`Demo only: signed in as ${label}. Connect a backend to authenticate real accounts.`);
  };

  const inputClass =
    "w-full min-h-[44px] rounded-lg border border-slate-200 bg-white px-3 text-[14px] text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15";
  const labelClass = "mb-1.5 block text-[13px] font-semibold text-slate-700";

  return (
    <main className="flex min-h-screen flex-col bg-[#0F172A] font-[Inter,Arial,Helvetica,sans-serif] text-[#0F172A]">
      <header className="flex h-[72px] items-center justify-between px-[max(calc((100vw-1200px)/2),5vw)] text-white">
        <a href="/" className="flex items-center gap-2.5 text-[20px] font-extrabold tracking-tight text-white no-underline">
          <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-blue-700 text-[12px] font-bold text-white">
            CC
          </span>
          <span>
            Career<span className="text-[#93B4FF]">Connect</span>
          </span>
        </a>
        <div className="flex items-center gap-4 text-[13px] text-slate-300">
          <span className="hidden sm:inline">New here?</span>
          <a
            href={variant === "employer" ? "/register?role=employer" : "/register?role=job-seeker"}
            className="rounded-lg border border-slate-500 px-4 py-2.5 text-[13px] font-bold text-white no-underline transition hover:bg-white/10"
          >
            Create account
          </a>
        </div>
      </header>

      <section className="flex flex-1 items-center justify-center px-5 py-10">
        <div className="w-full max-w-[400px] rounded-2xl bg-white p-8 shadow-2xl sm:p-9">
          <div className="mb-7 text-center">
            <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-xl bg-[#0F172A] text-[16px] font-extrabold text-white">
              CC
            </div>
            <h1 className="text-[22px] font-bold text-[#0F172A]">{copy.h1}</h1>
            <p className="mt-2 text-[14px] text-slate-500">{copy.sub}</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="login-email" className={labelClass}>
                Email address
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((v) => ({ ...v, email: "" }));
                  setNotice("");
                }}
                className={inputClass}
              />
              {errors.email && (
                <small className="mt-1 block text-[12px] text-red-600">{errors.email}</small>
              )}
            </div>

            <div className="mb-4">
              <label htmlFor="login-password" className={labelClass}>
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrors((v) => ({ ...v, password: "" }));
                    setNotice("");
                  }}
                  className={`${inputClass} pr-14`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 border-0 bg-transparent text-[12px] font-bold text-blue-700"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              {errors.password && (
                <small className="mt-1 block text-[12px] text-red-600">{errors.password}</small>
              )}
            </div>

            <div className="mb-5 flex items-center justify-between text-[13px]">
              <label className="flex cursor-pointer items-center gap-1.5 text-slate-500">
                <input type="checkbox" className="h-[15px] w-[15px]" />
                Remember me
              </label>
              <a href="#forgot" className="font-medium text-blue-700 no-underline">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="flex w-full min-h-[44px] items-center justify-center rounded-lg bg-blue-700 px-5 text-[14px] font-bold text-white transition hover:bg-blue-800"
            >
              Sign in
            </button>
          </form>

          {notice && (
            <div
              role="status"
              className="mt-4 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-3 text-[13px] leading-relaxed text-blue-800"
            >
              {notice}
            </div>
          )}

          <p className="mt-6 text-center text-[13px] text-slate-500">
            Don&apos;t have an account?{" "}
            <a
              href={variant === "employer" ? "/register?role=employer" : "/register?role=job-seeker"}
              className="font-semibold text-blue-700 no-underline"
            >
              Create one
            </a>
          </p>
        </div>
      </section>

      <footer className="px-5 py-6 text-center text-[12px] text-slate-400">
        © {new Date().getFullYear()} CareerConnect. All rights reserved.
      </footer>
    </main>
  );
}
