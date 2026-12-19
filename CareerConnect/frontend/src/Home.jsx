import React, { useState } from "react";

const jobs = [
  { title: "UI/UX Designer", company: "DeltaTech", location: "Pune, Maharashtra", type: "Full-time" },
  { title: "Product Designer", company: "Adobe", location: "Bengaluru, India", type: "Full-time" },
  { title: "UX Researcher", company: "Capgemini", location: "India, Remote", type: "Full-time" },
];

const features = [
  {
    icon: "⌕",
    title: "Easy job search",
    description: "Find roles by keyword and location, so you can focus on opportunities that suit you.",
  },
  {
    icon: "🗎",
    title: "Simple applications",
    description: "Bring your experience together in one profile and take the next step with confidence.",
  },
  {
    icon: "💼︎",
    title: "Career opportunities",
    description: "Explore different companies, roles and ways of working to discover your next chapter.",
  },
];

const steps = [
  {
    number: "01",
    title: "Create Account",
    description: "Register and introduce yourself. Add your skills, education and experience.",
  },
  {
    number: "02",
    title: "Find Jobs",
    description: "Search by role and location to discover opportunities that fit your goals.",
  },
  {
    number: "03",
    title: "Apply",
    description: "Choose a role, share your profile and take the next step in your career.",
  },
];

const SectionLabel = ({ children }) => (
  <span className="mb-4 block text-[11px] font-semibold uppercase tracking-[2px] text-[#64748B]">
    {children}
  </span>
);

function Home() {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);

  const goTo = (path) => {
    window.location.href = path;
  };

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (keyword.trim()) params.set("keyword", keyword.trim());
    if (location.trim()) params.set("location", location.trim());

    window.location.href = `/browse-jobs?${params.toString()}`;
  };

  // close dropdowns on outside click
  React.useEffect(() => {
    const close = () => {
      setLoginOpen(false);
      setRegisterOpen(false);
    };
    if (loginOpen || registerOpen) {
      document.addEventListener("click", close);
      return () => document.removeEventListener("click", close);
    }
  }, [loginOpen, registerOpen]);


  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#F8FAFC] font-[Arial,Helvetica,sans-serif] text-[#0F172A]">

      {/* HERO */}

      <section id="home" className="bg-[#0F172A] text-white">

        <div className="mx-auto max-w-[1800px] px-6 sm:px-10 lg:px-[3.1%]">

          {/* NAVBAR */}

          <nav className="flex min-h-[90px] items-center justify-between gap-5">

            <a href="#home" className="text-[23px] font-bold tracking-tight text-white no-underline">
              CareerConnect
            </a>

            <div className="flex items-center gap-4 sm:gap-7 lg:gap-9">

              <div className="hidden items-center gap-8 md:flex">
                <a href="#home" className="text-[15px] text-white no-underline hover:text-white/70">Home</a>
                <a href="#about" className="text-[15px] text-white no-underline hover:text-white/70">About Us</a>
                <a href="#contact" className="text-[15px] text-white no-underline hover:text-white/70">Contact Us</a>
              </div>

              {/* Login dropdown */}
              <div className="relative" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  onClick={() => {
                    setLoginOpen((v) => !v);
                    setRegisterOpen(false);
                  }}
                  className="flex items-center gap-2 rounded-lg border border-white/50 px-5 py-3 text-[14px] font-medium text-white transition hover:bg-white/10"
                >
                  Login
                  <span className="text-[10px] opacity-80">{loginOpen ? "▲" : "▼"}</span>
                </button>
                {loginOpen && (
                  <div className="absolute right-0 top-full z-50 mt-2 min-w-[220px] overflow-hidden rounded-xl border border-white/10 bg-[#0F172A] shadow-xl">
                    <button
                      type="button"
                      onClick={() => goTo("/login")}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left text-[14px] text-white transition hover:bg-white/10"
                    >
                      <span className="text-[16px]">◎</span>
                      Welcome Back
                    </button>
                    <button
                      type="button"
                      onClick={() => goTo("/login?role=job-seeker")}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left text-[14px] text-white transition hover:bg-white/10"
                    >
                      <span className="text-[16px]">⌕</span>
                      Job Seeker
                    </button>
                    <button
                      type="button"
                      onClick={() => goTo("/login?role=employer")}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left text-[14px] text-white transition hover:bg-white/10"
                    >
                      <span className="text-[16px]">▤</span>
                      Company / Enterprise
                    </button>
                  </div>
                )}
              </div>

              {/* Register dropdown */}
              <div className="relative" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  onClick={() => {
                    setRegisterOpen((v) => !v);
                    setLoginOpen(false);
                  }}
                  className="flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-[14px] font-semibold text-[#1D4ED8] transition hover:bg-[#DBEAFE]"
                >
                  Register
                  <span className="text-[10px] opacity-70">{registerOpen ? "▲" : "▼"}</span>
                </button>
                {registerOpen && (
                  <div className="absolute right-0 top-full z-50 mt-2 min-w-[200px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
                    <button
                      type="button"
                      onClick={() => goTo("/register?role=job-seeker")}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left text-[14px] text-[#0F172A] transition hover:bg-slate-50"
                    >
                      <span className="text-[16px]">⌕</span>
                      Job Seeker
                    </button>
                    <button
                      type="button"
                      onClick={() => goTo("/register?role=employer")}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left text-[14px] text-[#0F172A] transition hover:bg-slate-50"
                    >
                      <span className="text-[16px]">▤</span>
                      Employer
                    </button>
                  </div>
                )}
              </div>

            </div>
          </nav>


          {/* HERO CONTENT */}

          <div className="grid grid-cols-1 items-center gap-12 pb-16 pt-20 md:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:pb-20 lg:pt-24">

            <div>

              <span className="mb-7 block text-[13px] font-semibold tracking-[1.5px] text-[#FFFFFF]">
                YOUR NEXT CHAPTER STARTS HERE
              </span>

              <h1 className="max-w-[780px] text-[48px] font-bold leading-[1.13] tracking-[-1.5px] sm:text-[62px] lg:text-[clamp(60px,4.3vw,82px)]">
                Find a job.
                <br />
                Build your future.
              </h1>

              <p className="mt-7 max-w-[850px] text-[16px] leading-[1.8] text-[#FFFFFF] sm:text-[18px]">
                Welcome to CareerConnect. Discover opportunities that match your skills,
                connect with employers and take the next step in your career.
              </p>

            </div>

            {/* HERO CARD */}

            <div className="w-full rounded-[20px] bg-white p-7 text-[#0F172A] shadow-lg sm:p-9 lg:max-w-[650px] lg:justify-self-end">

              <span className="text-[12px] font-semibold tracking-[1px] text-[#64748B]">
                MADE FOR YOUR NEXT MOVE
              </span>

              <h2 className="mt-7 text-[27px] font-bold leading-[1.4] sm:text-[30px] lg:text-[32px]">
                Good work starts
                <br />
                with the right connection.
              </h2>

              <div className="mt-8 flex items-center gap-5 rounded-[15px] bg-white px-6 py-6">

                <span className="text-[25px] text-[#64748B]">💼︎</span>

                <div>
                  <h3 className="text-[16px] font-bold">
                    Explore what's next
                  </h3>
                  <p className="mt-3 text-[14px] text-[#64748B]">
                    Design · Technology · Business
                  </p>
                </div>

              </div>

              <p className="mt-7 text-[14px] text-[#64748B]">
                Your skills. Your ambitions. Your next chapter.
              </p>

            </div>
          </div>

          {/* SEARCH BAR */}

          <div className="rounded-[16px] bg-white p-3 sm:p-4">

            <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_1fr_auto]">

              <div className="flex min-h-[88px] items-center gap-5 rounded-[12px] bg-[#F8FAFC] px-6">

                <span className="text-[26px] text-[#0F172A]">⌕</span>

                <div className="min-w-0 flex-1">
                  <input
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    placeholder="Job title or keyword"
                    className="w-full bg-transparent text-[15px] text-[#0F172A] outline-none placeholder:text-[#64748B]"
                  />
                  <small className="mt-2 block text-[13px] text-[#64748B]">
                    e.g. UI/UX Designer
                  </small>
                </div>

              </div>

              <div className="flex min-h-[88px] items-center gap-5 rounded-[12px] bg-[#F8FAFC] px-6">

                <span className="text-[25px] text-[#64748B]">⌖</span>

                <div className="min-w-0 flex-1">
                  <input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    placeholder="Location"
                    className="w-full bg-transparent text-[15px] text-[#0F172A] outline-none placeholder:text-[#64748B]"
                  />
                  <small className="mt-2 block text-[13px] text-[#64748B]">
                    City or remote
                  </small>
                </div>

              </div>

              <button
                onClick={handleSearch}
                className="min-h-[70px] rounded-[12px] bg-[#1D4ED8] px-9 text-[15px] font-semibold text-white transition hover:bg-[#1E40AF]"
              >
                Find Jobs
              </button>

            </div>
          </div>

          {/* POPULAR SEARCHES */}

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4 py-12 text-[14px] text-white/80">

            <span>Popular searches:</span>

            <a href="/browse-jobs?keyword=UI%2FUX+Designer" className="text-white no-underline hover:underline">
              UI/UX Design
            </a>

            <a href="/browse-jobs?keyword=Software+Development" className="text-white no-underline hover:underline">
              Software Development
            </a>

            <a href="/browse-jobs?keyword=Marketing" className="text-white no-underline hover:underline">
              Marketing
            </a>

          </div>

        </div>
      </section>

      {/* ABOUT */}

      <section id="about" className="mx-auto grid max-w-[1800px] grid-cols-1 items-center gap-10 px-6 py-20 sm:px-10 md:grid-cols-2 lg:gap-20 lg:px-[5%] lg:py-24">

        <div>
          <SectionLabel>About Us</SectionLabel>

          <h2 className="text-[34px] font-bold leading-[1.3] tracking-tight sm:text-[42px] lg:text-[46px]">
            Connecting ambition
            <br />
            with opportunity.
          </h2>
        </div>

        <div>
          <h3 className="mb-5 text-[21px] font-bold">
            A better place to start your next chapter.
          </h3>

          <p className="text-[15px] leading-[2] text-[#777]">
            CareerConnect brings job seekers and career opportunities together in one simple place.
            Whether you're starting out or ready for a new direction, find roles that fit your
            skills and ambitions.
          </p>

          <strong className="mt-5 block text-[14px] leading-[1.8]">
            Discover possibilities. Make meaningful connections. Move forward.
          </strong>
        </div>

      </section>

      {/* FEATURES */}

      <section className="bg-[#F8FAFC]">

        <div className="mx-auto max-w-[1800px] px-6 py-20 sm:px-10 lg:px-[5%] lg:py-24">

          <div className="mb-12">
            <SectionLabel>Why CareerConnect</SectionLabel>

            <h2 className="text-[32px] font-bold tracking-tight sm:text-[40px] lg:text-[44px]">
              Less searching. More possibility.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">

            {features.map((feature) => (
              <article
                key={feature.title}
                className="min-h-[220px] rounded-[18px] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8"
              >
                <div className="mb-7 grid h-12 w-12 place-items-center rounded-[10px] bg-[#F8FAFC] text-[25px] text-[#1D4ED8]">
                  {feature.icon}
                </div>

                <h3 className="mb-4 text-[19px] font-bold">
                  {feature.title}
                </h3>

                <p className="text-[14px] leading-[1.9] text-[#777]">
                  {feature.description}
                </p>
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* FEATURED JOBS */}

      <section id="jobs">

        <div className="mx-auto max-w-[1800px] px-6 py-20 sm:px-10 lg:px-[5%] lg:py-24">

          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

            <div>
              <SectionLabel>Find Your Next Opportunity</SectionLabel>

              <h2 className="text-[34px] font-bold sm:text-[42px] lg:text-[44px]">
                Featured Jobs
              </h2>

              <p className="mt-4 text-[15px] text-[#777]">
                A selection of sample roles to inspire your next move.
              </p>
            </div>

            <a href="/browse-jobs" className="text-[14px] font-semibold text-[#1D4ED8] no-underline hover:underline">
              Explore opportunities →
            </a>

          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">

            {jobs.map((job) => (
              <article
                key={job.title}
                className="rounded-[16px] border border-[#E2E8F0] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8"
              >

                <span className="inline-block rounded-full bg-[#DBEAFE] px-4 py-2 text-[12px] font-semibold text-[#1D4ED8]">
                  {job.type}
                </span>

                <h3 className="mt-7 text-[21px] font-bold">
                  {job.title}
                </h3>

                <p className="mt-2 text-[14px] text-[#777]">
                  {job.company}
                </p>

                <div className="mt-7 text-[13px] text-[#777]">
                  <span className="mr-2 text-[#1D4ED8]">⌖</span>
                  {job.location}
                </div>

                <button
                  onClick={() => goTo("/browse-jobs")}
                  className="mt-8 w-full rounded-[9px] bg-[#1D4ED8] py-3.5 text-[14px] font-semibold text-white transition hover:bg-[#1E40AF]"
                >
                  View Details →
                </button>

              </article>
            ))}

          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}

      <section className="bg-[#F8FAFC]">

        <div className="mx-auto max-w-[1800px] px-6 py-20 sm:px-10 lg:px-[5%] lg:py-24">

          <div className="mb-14 text-center">
            <SectionLabel>How It Works</SectionLabel>

            <h2 className="text-[32px] font-bold sm:text-[40px] lg:text-[44px]">
              Your next chapter, in three simple steps.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-14">

            {steps.map((step) => (
              <article key={step.number} className="px-3">

                <span className="mb-6 grid h-12 w-12 place-items-center rounded-full bg-[#DBEAFE] text-[14px] font-bold text-[#1D4ED8]">
                  {step.number}
                </span>

                <h3 className="mb-4 text-[20px] font-bold">
                  {step.title}
                </h3>

                <p className="text-[14px] leading-[1.9] text-[#777]">
                  {step.description}
                </p>

              </article>
            ))}

          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer id="contact" className="bg-[#0F172A] text-white">

        <div className="mx-auto max-w-[1800px] px-6 pt-16 pb-8 sm:px-10 lg:px-[5%] lg:pt-20">

          <div className="grid grid-cols-2 gap-10 border-b border-white/20 pb-12 md:grid-cols-[2fr_1fr_1fr_1fr] lg:gap-16">

            <div className="col-span-2 md:col-span-1">
              <h3 className="mb-5 text-[23px] font-bold">
                CareerConnect
              </h3>

              <p className="max-w-[300px] text-[13px] leading-[2] text-white/75">
                Connecting ambition with opportunity.
                <br />
                Find your next chapter with CareerConnect.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="mb-2 text-[15px] font-bold">Quick Links</h4>
              <a href="#home" className="text-[13px] text-white/75 no-underline hover:text-white">Home</a>
              <a href="/browse-jobs" className="text-[13px] text-white/75 no-underline hover:text-white">Find Jobs</a>
              <a href="/register" className="text-[13px] text-white/75 no-underline hover:text-white">Register</a>
              <a href="/login" className="text-[13px] text-white/75 no-underline hover:text-white">Login</a>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="mb-2 text-[15px] font-bold">CareerConnect</h4>
              <a href="#about" className="text-[13px] text-white/75 no-underline hover:text-white">About Us</a>
              <a href="/browse-jobs" className="text-[13px] text-white/75 no-underline hover:text-white">Find Jobs</a>
              <a href="#contact" className="text-[13px] text-white/75 no-underline hover:text-white">Contact Us</a>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="mb-2 text-[15px] font-bold">Follow us</h4>
              <a href="#contact" className="text-[13px] text-white/75 no-underline hover:text-white">LinkedIn ↗</a>
              <a href="#contact" className="text-[13px] text-white/75 no-underline hover:text-white">Instagram ↗</a>
              <a href="#contact" className="text-[13px] text-white/75 no-underline hover:text-white">Facebook ↗</a>
            </div>

          </div>

          <div className="flex flex-col justify-between gap-4 pt-7 text-[12px] text-white/70 sm:flex-row">
            <span>© 2026 CareerConnect. All rights reserved.</span>
            <span>Built around your next move.</span>
          </div>

        </div>
      </footer>

    </main>
  );
}

export default Home;