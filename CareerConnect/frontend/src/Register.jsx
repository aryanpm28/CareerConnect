import { useState } from "react";

const seekerSteps = ["Sign-in details", "Verify email", "Your details", "Professional profile"];
const employerSteps = ["Account", "Company", "Hiring needs", "Review"];

export default function Register() {
  const params = new URLSearchParams(window.location.search);
  const role = params.get("role") === "employer" ? "employer" : "job-seeker";
  const isEmployer = role === "employer";
  const steps = isEmployer ? employerSteps : seekerSteps;

  const initial = {
    email: "",
    password: "",
    confirmPassword: "",
    otp: "",
    name: "",
    phone: "",
    city: "",
    headline: "",
    experience: "",
    education: "",
    skills: "",
    jobTitle: "",
    companyName: "",
    companySize: "",
    industry: "",
    website: "",
    hiringRoles: "",
    locations: "",
  };

  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const update = (e) => {
    const { name, value } = e.target;
    setForm((v) => ({ ...v, [name]: value }));
    setErrors((v) => ({ ...v, [name]: "" }));
    setNotice("");
  };

  const validate = () => {
    const e = {};
    if (isEmployer) {
      if (step === 0) {
        if (form.name.trim().length < 2) e.name = "Enter your full name.";
        if (!form.jobTitle.trim()) e.jobTitle = "Enter your job title.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid work email.";
        if (!/^[0-9+\-\s()]{10,15}$/.test(form.phone)) e.phone = "Enter a valid phone number.";
        if (form.password.length < 8) e.password = "At least 8 characters, with a number and a capital letter.";
        else if (!/[A-Z]/.test(form.password) || !/[0-9]/.test(form.password))
          e.password = "At least 8 characters, with a number and a capital letter.";
        if (form.password !== form.confirmPassword) e.confirmPassword = "Passwords do not match.";
      }
      if (step === 1) {
        if (form.companyName.trim().length < 2) e.companyName = "Enter company name.";
        if (!form.industry) e.industry = "Select industry.";
        if (!form.companySize) e.companySize = "Select company size.";
      }
      if (step === 2) {
        if (!form.hiringRoles.trim()) e.hiringRoles = "Enter roles you are hiring for.";
      }
    } else {
      if (step === 0) {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email address.";
        if (form.password.length < 8) e.password = "Use at least 8 characters.";
        if (form.password !== form.confirmPassword) e.confirmPassword = "Passwords do not match.";
      }
      if (step === 1 && !/^\d{6}$/.test(form.otp)) e.otp = "Enter a 6-digit demo code.";
      if (step === 2) {
        if (form.name.trim().length < 2) e.name = "Enter your full name.";
        if (!/^[0-9+\-\s()]{10,15}$/.test(form.phone)) e.phone = "Enter a valid phone number.";
        if (!form.city.trim()) e.city = "Enter your city.";
      }
      if (step === 3) {
        if (!form.headline.trim()) e.headline = "Add a professional headline.";
        if (!form.education) e.education = "Select your education.";
        if (!form.skills.trim()) e.skills = "Add at least one skill.";
      }
    }
    setErrors(e);
    return !Object.keys(e).length;
  };

  const next = () => {
    if (!validate()) return;
    if (step < 3) {
      setStep((s) => s + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setNotice(
        "Your sign-up details are ready. Connect a backend to create your account and verify your email."
      );
    }
  };

  const fieldError = (key) =>
    errors[key] ? (
      <small className="mt-1 block text-[12px] text-red-600">{errors[key]}</small>
    ) : null;

  const inputClass =
    "w-full min-h-[44px] rounded-lg border border-slate-200 bg-slate-50 px-3 text-[14px] text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/15";
  const labelClass = "mb-1.5 block text-[13px] font-semibold text-slate-700";

  // ——— EMPLOYER REGISTER (matches design) ———
  if (isEmployer) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#0F172A] px-4 py-10 font-[Inter,Arial,Helvetica,sans-serif]">
        <div className="w-full max-w-[720px] rounded-2xl border-2 border-blue-500 bg-white p-6 shadow-2xl sm:p-8">
          {/* Step tabs */}
          <div className="mb-8 flex border-b border-slate-200 text-[13px]">
            {steps.map((label, i) => (
              <div
                key={label}
                className={`flex-1 border-b-2 pb-3 text-center font-medium ${
                  i === step
                    ? "border-blue-600 text-blue-700"
                    : i < step
                      ? "border-transparent text-slate-600"
                      : "border-transparent text-slate-400"
                }`}
              >
                {i + 1}. {label}
              </div>
            ))}
          </div>

          {/* Step 0: Account */}
          {step === 0 && (
            <>
              <h1 className="text-[22px] font-bold text-slate-900">Your account</h1>
              <p className="mt-1 text-[14px] text-slate-500">
                You&apos;ll use these details to sign in and manage job posts.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="emp-name" className={labelClass}>
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="emp-name"
                    name="name"
                    placeholder=""
                    value={form.name}
                    onChange={update}
                    className={inputClass}
                  />
                  {fieldError("name")}
                </div>
                <div>
                  <label htmlFor="emp-title" className={labelClass}>
                    Job Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="emp-title"
                    name="jobTitle"
                    placeholder="e.g. HR Manager"
                    value={form.jobTitle}
                    onChange={update}
                    className={inputClass}
                  />
                  {fieldError("jobTitle")}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="emp-email" className={labelClass}>
                    Work Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="emp-email"
                    name="email"
                    type="email"
                    placeholder="name@company.com"
                    value={form.email}
                    onChange={update}
                    className={inputClass}
                  />
                  {fieldError("email")}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="emp-phone" className={labelClass}>
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-2">
                    <select
                      className="min-h-[44px] w-[90px] rounded-lg border border-slate-200 bg-slate-50 px-2 text-[14px] text-slate-800 outline-none focus:border-blue-600"
                      defaultValue="+91"
                    >
                      <option value="+91">+91</option>
                      <option value="+1">+1</option>
                      <option value="+44">+44</option>
                    </select>
                    <input
                      id="emp-phone"
                      name="phone"
                      type="tel"
                      placeholder=""
                      value={form.phone}
                      onChange={update}
                      className={`${inputClass} flex-1`}
                    />
                  </div>
                  {fieldError("phone")}
                </div>
                <div>
                  <label htmlFor="emp-password" className={labelClass}>
                    Password <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="emp-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      value={form.password}
                      onChange={update}
                      className={`${inputClass} pr-14`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[13px] font-medium text-blue-600"
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                  <p className="mt-1 text-[12px] text-slate-400">
                    At least 8 characters, with a number and a capital letter.
                  </p>
                  {fieldError("password")}
                </div>
                <div>
                  <label htmlFor="emp-confirm" className={labelClass}>
                    Confirm Password <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="emp-confirm"
                    name="confirmPassword"
                    type="password"
                    value={form.confirmPassword}
                    onChange={update}
                    className={inputClass}
                  />
                  {fieldError("confirmPassword")}
                </div>
              </div>
            </>
          )}

          {/* Step 1: Company */}
          {step === 1 && (
            <>
              <h1 className="text-[22px] font-bold text-slate-900">Company</h1>
              <p className="mt-1 text-[14px] text-slate-500">Tell us about your organisation.</p>
              <div className="mt-6 grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="emp-company" className={labelClass}>
                    Company name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="emp-company"
                    name="companyName"
                    value={form.companyName}
                    onChange={update}
                    className={inputClass}
                  />
                  {fieldError("companyName")}
                </div>
                <div>
                  <label htmlFor="emp-industry" className={labelClass}>
                    Industry <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="emp-industry"
                    name="industry"
                    value={form.industry}
                    onChange={update}
                    className={inputClass}
                  >
                    <option value="">Select industry</option>
                    <option>Technology</option>
                    <option>Finance</option>
                    <option>Healthcare</option>
                    <option>Education</option>
                    <option>Manufacturing</option>
                    <option>Other</option>
                  </select>
                  {fieldError("industry")}
                </div>
                <div>
                  <label htmlFor="emp-size" className={labelClass}>
                    Company size <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="emp-size"
                    name="companySize"
                    value={form.companySize}
                    onChange={update}
                    className={inputClass}
                  >
                    <option value="">Select size</option>
                    <option>1–10</option>
                    <option>11–50</option>
                    <option>51–200</option>
                    <option>201–1000</option>
                    <option>1000+</option>
                  </select>
                  {fieldError("companySize")}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="emp-website" className={labelClass}>
                    Website
                  </label>
                  <input
                    id="emp-website"
                    name="website"
                    placeholder="https://"
                    value={form.website}
                    onChange={update}
                    className={inputClass}
                  />
                </div>
              </div>
            </>
          )}

          {/* Step 2: Hiring needs */}
          {step === 2 && (
            <>
              <h1 className="text-[22px] font-bold text-slate-900">Hiring needs</h1>
              <p className="mt-1 text-[14px] text-slate-500">What roles are you looking to fill?</p>
              <div className="mt-6 grid grid-cols-1 gap-y-4">
                <div>
                  <label htmlFor="emp-roles" className={labelClass}>
                    Roles you are hiring for <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="emp-roles"
                    name="hiringRoles"
                    rows={3}
                    placeholder="e.g. Software Engineer, Product Designer"
                    value={form.hiringRoles}
                    onChange={update}
                    className={`${inputClass} min-h-[90px] resize-y py-3`}
                  />
                  {fieldError("hiringRoles")}
                </div>
                <div>
                  <label htmlFor="emp-locations" className={labelClass}>
                    Preferred locations
                  </label>
                  <input
                    id="emp-locations"
                    name="locations"
                    placeholder="e.g. Bengaluru, Remote"
                    value={form.locations}
                    onChange={update}
                    className={inputClass}
                  />
                </div>
              </div>
            </>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <>
              <h1 className="text-[22px] font-bold text-slate-900">Review</h1>
              <p className="mt-1 text-[14px] text-slate-500">Confirm your details before finishing.</p>
              <div className="mt-6 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-[14px]">
                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">Full name</span>
                  <span className="font-medium text-slate-900">{form.name || "—"}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">Job title</span>
                  <span className="font-medium text-slate-900">{form.jobTitle || "—"}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">Work email</span>
                  <span className="font-medium text-slate-900">{form.email || "—"}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">Company</span>
                  <span className="font-medium text-slate-900">{form.companyName || "—"}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">Industry</span>
                  <span className="font-medium text-slate-900">{form.industry || "—"}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-slate-500">Hiring for</span>
                  <span className="font-medium text-slate-900">{form.hiringRoles || "—"}</span>
                </div>
              </div>
            </>
          )}

          {/* Actions */}
          <div className="mt-8 flex items-center justify-between border-t border-dashed border-slate-200 pt-5">
            <div>
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setErrors({});
                    setNotice("");
                    setStep((s) => s - 1);
                  }}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-[13px] font-semibold text-slate-600 hover:bg-slate-50"
                >
                  ← Back
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={next}
              className="rounded-lg bg-blue-600 px-6 py-2.5 text-[14px] font-semibold text-white hover:bg-blue-700"
            >
              {step === 3 ? "Finish" : "Continue"}
            </button>
          </div>

          {notice && (
            <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-3 text-[13px] text-blue-800">
              {notice}
            </div>
          )}
        </div>
      </main>
    );
  }

  // ——— JOB SEEKER REGISTER ———
  const stepTitles = [
    "Create your account",
    "Verify your email",
    "A little about you",
    "Build your professional profile",
  ];
  const stepSubs = [
    "Enter your sign-in details to get started.",
    "Confirm your email address to continue.",
    "Add your basic contact information.",
    "Help employers understand what you bring to the table.",
  ];

  return (
    <main className="min-h-screen bg-[#F8FAFC] font-[Inter,Arial,Helvetica,sans-serif] text-[#0F172A]">
      <header className="flex h-[72px] items-center justify-between bg-[#0F172A] px-[max(calc((100vw-1200px)/2),5vw)] text-white">
        <a href="/" className="flex items-center gap-2.5 text-[20px] font-extrabold tracking-tight text-white no-underline">
          <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-blue-700 text-[12px] font-bold text-white">
            CC
          </span>
          <span>
            Career<span className="text-[#93B4FF]">Connect</span>
          </span>
        </a>
        <div className="flex items-center gap-4 text-[13px] text-slate-300">
          <span className="hidden sm:inline">Already a member?</span>
          <a
            href="/login?role=job-seeker"
            className="rounded-lg border border-slate-500 px-4 py-2.5 text-[13px] font-bold text-white no-underline transition hover:bg-white/10"
          >
            Sign in
          </a>
        </div>
      </header>

      <section className="relative flex min-h-[220px] items-center bg-[#0F172A] px-[max(calc((100vw-1120px)/2),7vw)] py-12 text-white">
        <div className="max-w-[540px]">
          <span className="block text-[11px] font-extrabold tracking-[1.8px] text-[#93B4FF]">
            YOUR NEXT CHAPTER STARTS HERE
          </span>
          <h1 className="my-3 text-[clamp(28px,4.5vw,36px)] font-bold leading-[1.15] tracking-tight">
            Make your next move
            <br />
            <em className="not-italic text-[#8FB2FF]">count.</em>
          </h1>
          <p className="max-w-[470px] text-[14px] leading-[1.8] text-slate-300">
            Create your CareerConnect account and take the next step toward the right opportunity.
          </p>
        </div>
      </section>

      <section className="mx-auto mb-12 mt-9 grid w-[min(1120px,calc(100%-44px))] grid-cols-1 gap-8 lg:grid-cols-[270px_minmax(0,1fr)]">
        <aside className="px-1 py-4">
          <span className="block text-[11px] font-extrabold tracking-[1.8px] text-blue-700">
            CREATE YOUR ACCOUNT
          </span>
          <h2 className="my-3 text-[23px] font-bold leading-snug tracking-tight">
            Get started in a few easy steps.
          </h2>
          <div className="relative mt-8 grid gap-4">
            <div className="absolute bottom-8 left-[15px] top-8 hidden w-px bg-slate-200 lg:block" />
            {steps.map((label, i) => {
              const isActive = i === step;
              const isDone = i < step;
              return (
                <div
                  key={label}
                  className={`relative flex items-center gap-3 text-[13px] font-semibold ${
                    isActive ? "text-blue-700" : isDone ? "text-slate-700" : "text-slate-400"
                  }`}
                >
                  <span
                    className={`z-10 grid h-8 w-8 flex-shrink-0 place-items-center rounded-full border text-[11px] ${
                      isActive
                        ? "border-blue-700 bg-blue-700 text-white shadow-[0_0_0_4px_#dbeafe]"
                        : isDone
                          ? "border-green-200 bg-green-100 text-green-700"
                          : "border-slate-200 bg-white text-slate-400"
                    }`}
                  >
                    {isDone ? "✓" : `0${i + 1}`}
                  </span>
                  <span>{label}</span>
                </div>
              );
            })}
          </div>
        </aside>

        <section className="rounded-[14px] border border-slate-200 bg-white p-6 shadow-[0_10px_35px_#0f172a08] sm:p-8">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-extrabold tracking-wide text-blue-700">
                STEP {step + 1} OF 4
              </span>
              <h2 className="mt-2 text-[21px] font-bold tracking-tight">{stepTitles[step]}</h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-slate-500">{stepSubs[step]}</p>
            </div>
            <span className="whitespace-nowrap rounded-full bg-blue-50 px-2.5 py-1.5 text-[12px] font-bold text-blue-700">
              {step + 1}/4
            </span>
          </div>

          <div className="my-6 h-1 overflow-hidden rounded-full bg-slate-100">
            <span
              className="block h-full rounded-full bg-blue-700 transition-all duration-200"
              style={{ width: `${(step + 1) * 25}%` }}
            />
          </div>

          {step === 0 && (
            <>
              <div className="mb-4">
                <label htmlFor="ccr-email" className={labelClass}>
                  Email address
                </label>
                <input
                  id="ccr-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={update}
                  className={inputClass}
                />
                {fieldError("email")}
              </div>
              <div className="mb-4">
                <label htmlFor="ccr-password" className={labelClass}>
                  Create password
                </label>
                <div className="relative">
                  <input
                    id="ccr-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="At least 8 characters"
                    value={form.password}
                    onChange={update}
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
                {fieldError("password")}
              </div>
              <div className="mb-4">
                <label htmlFor="ccr-confirm" className={labelClass}>
                  Confirm password
                </label>
                <input
                  id="ccr-confirm"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Enter your password again"
                  value={form.confirmPassword}
                  onChange={update}
                  className={inputClass}
                />
                {fieldError("confirmPassword")}
              </div>
            </>
          )}

          {step === 1 && (
            <div className="mx-auto mb-7 max-w-[430px] text-center">
              <div className="mx-auto mb-3 grid h-[52px] w-[52px] place-items-center rounded-full bg-blue-50 text-[23px] text-blue-700">
                ✉
              </div>
              <h3 className="mb-2 text-[16px] font-bold">One quick email check.</h3>
              <p className="text-[13px] leading-relaxed text-slate-500">
                Enter the 6-digit code for <strong>{form.email}</strong>.
              </p>
              <div className="mt-6 text-left">
                <label htmlFor="ccr-otp" className={labelClass}>
                  6-digit verification code
                </label>
                <input
                  id="ccr-otp"
                  name="otp"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="— — — — — —"
                  value={form.otp}
                  onChange={update}
                  className={`${inputClass} text-center text-[17px] font-bold tracking-[7px]`}
                />
                {fieldError("otp")}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
              <div className="mb-4 sm:col-span-2">
                <label htmlFor="ccr-name" className={labelClass}>
                  Full name
                </label>
                <input
                  id="ccr-name"
                  name="name"
                  value={form.name}
                  onChange={update}
                  className={inputClass}
                />
                {fieldError("name")}
              </div>
              <div className="mb-4">
                <label htmlFor="ccr-phone" className={labelClass}>
                  Phone number
                </label>
                <input
                  id="ccr-phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={update}
                  className={inputClass}
                />
                {fieldError("phone")}
              </div>
              <div className="mb-4">
                <label htmlFor="ccr-city" className={labelClass}>
                  City
                </label>
                <input
                  id="ccr-city"
                  name="city"
                  value={form.city}
                  onChange={update}
                  className={inputClass}
                />
                {fieldError("city")}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
              <div className="mb-4 sm:col-span-2">
                <label htmlFor="ccr-headline" className={labelClass}>
                  Professional headline
                </label>
                <input
                  id="ccr-headline"
                  name="headline"
                  value={form.headline}
                  onChange={update}
                  className={inputClass}
                />
                {fieldError("headline")}
              </div>
              <div className="mb-4">
                <label htmlFor="ccr-experience" className={labelClass}>
                  Experience level
                </label>
                <select
                  id="ccr-experience"
                  name="experience"
                  value={form.experience}
                  onChange={update}
                  className={inputClass}
                >
                  <option value="">Select experience</option>
                  <option>Fresher</option>
                  <option>0–2 years</option>
                  <option>2–5 years</option>
                  <option>5+ years</option>
                </select>
              </div>
              <div className="mb-4">
                <label htmlFor="ccr-education" className={labelClass}>
                  Education
                </label>
                <select
                  id="ccr-education"
                  name="education"
                  value={form.education}
                  onChange={update}
                  className={inputClass}
                >
                  <option value="">Select education</option>
                  <option>High School</option>
                  <option>Diploma</option>
                  <option>Bachelor&apos;s Degree</option>
                  <option>Master&apos;s Degree</option>
                  <option>Other</option>
                </select>
                {fieldError("education")}
              </div>
              <div className="mb-4 sm:col-span-2">
                <label htmlFor="ccr-skills" className={labelClass}>
                  Key skills
                </label>
                <textarea
                  id="ccr-skills"
                  name="skills"
                  rows={3}
                  value={form.skills}
                  onChange={update}
                  className={`${inputClass} min-h-[75px] resize-y py-3`}
                />
                {fieldError("skills")}
              </div>
            </div>
          )}

          <div className="mt-6 flex justify-end gap-2.5 border-t border-slate-100 pt-5">
            {step > 0 && (
              <button
                type="button"
                onClick={() => {
                  setErrors({});
                  setNotice("");
                  setStep((s) => s - 1);
                }}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-[13px] font-bold text-slate-600"
              >
                ← Back
              </button>
            )}
            <button
              type="button"
              onClick={next}
              className="flex min-h-[44px] items-center gap-3 rounded-lg bg-blue-700 px-5 text-[13px] font-bold text-white"
            >
              {step === 3 ? "Finish sign-up" : "Continue"} <span>→</span>
            </button>
          </div>

          {notice && (
            <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-3 text-[13px] text-blue-800">
              {notice}
            </div>
          )}
        </section>
      </section>

      <footer className="px-5 pb-6 text-center text-[12px] text-slate-400">
        © {new Date().getFullYear()} CareerConnect. All rights reserved.
      </footer>
    </main>
  );
}