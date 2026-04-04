import Link from "next/link";
import Image from "next/image";
import {
  Stethoscope,
  Mic,
  Brain,
  ShieldCheck,
  Clock,
  ArrowRight,
  Star,
  CheckCircle2,
  HeartPulse,
  Users,
  Zap,
} from "lucide-react";
import { AIDoctorAgents } from "@/lib/list";

const features = [
  {
    icon: Mic,
    title: "Voice-First Consultation",
    description:
      "Speak naturally with AI doctors trained on medical knowledge. No typing, no forms — just a real conversation.",
  },
  {
    icon: Brain,
    title: "AI-Powered Insights",
    description:
      "Get intelligent preliminary guidance powered by advanced AI tuned for medical understanding.",
  },
  {
    icon: ShieldCheck,
    title: "Private & Secure",
    description:
      "Your health data stays private. We use end-to-end encryption and never share your information.",
  },
  {
    icon: Clock,
    title: "24 / 7 Availability",
    description:
      "Get medical guidance anytime — nights, weekends, or holidays when your doctor isn't reachable.",
  },
  {
    icon: HeartPulse,
    title: "10+ Specialties",
    description:
      "From general health to cardiology, mental health, and more — choose the right specialist for your concern.",
  },
  {
    icon: Users,
    title: "Family Friendly",
    description:
      "Consult for you, your partner, kids, or elderly parents from a single account with ease.",
  },
];

const steps = [
  {
    num: "01",
    title: "Sign up for free",
    description: "Create your account in seconds using your email or social login.",
  },
  {
    num: "02",
    title: "Pick a specialist",
    description: "Choose from 10+ AI doctors matched to your health concern.",
  },
  {
    num: "03",
    title: "Start speaking",
    description: "Talk naturally — the AI listens, understands, and responds in real time.",
  },
  {
    num: "04",
    title: "Get guidance",
    description: "Receive clear, actionable preliminary advice with follow-up tips.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* ─── Navbar ─────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm group-hover:bg-blue-700 transition-colors duration-150">
                <Stethoscope className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <span className="font-semibold text-gray-900 text-lg tracking-tight">
                Medi<span className="text-blue-600">Voice</span>
              </span>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="#features" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Features
              </Link>
              <Link href="#how-it-works" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                How it works
              </Link>
              <Link href="#doctors" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Specialists
              </Link>
            </nav>
            <div className="flex items-center gap-3">
              <Link
                href="/sign-in"
                className="hidden sm:inline-flex text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
              >
                Sign in
              </Link>
              <Link
                href="/sign-up"
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors duration-150 shadow-sm"
              >
                Get started <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* ─── Hero ────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 pt-20 pb-28 sm:pt-28 sm:pb-36">
        {/* Decorative circles */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full bg-blue-100/60 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -left-24 h-[400px] w-[400px] rounded-full bg-indigo-100/50 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center gap-6">
            {/* Badge */}
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-700 tracking-wide">
              <Zap className="h-3.5 w-3.5" />
              AI-Powered Medical Consultation
            </span>

            {/* Headline */}
            <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl xl:text-7xl">
              Talk to a doctor.{" "}
              <span className="relative">
                <span className="text-blue-600">Instantly.</span>
                <span
                  aria-hidden
                  className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-blue-200"
                />
              </span>
            </h1>

            {/* Sub */}
            <p className="max-w-2xl text-base text-gray-600 sm:text-lg lg:text-xl leading-relaxed">
              MediVoice AI connects you with specialist AI doctors through natural voice conversations. Get
              preliminary guidance for your health concerns — anytime, anywhere.
            </p>

            {/* CTA row */}
            <div className="flex flex-col sm:flex-row items-center gap-3 mt-2">
              <Link
                href="/sign-up"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors duration-150 shadow-md shadow-blue-200"
              >
                Start free consultation <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3.5 text-sm font-semibold text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition-colors duration-150"
              >
                See how it works
              </Link>
            </div>

            {/* Trust row */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-gray-500">
              {["No credit card required", "10+ specialties", "24/7 available"].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-green-500" />
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Hero image / tablet mockup */}
          <div className="mt-16 mx-auto max-w-4xl relative">
            <div className="relative rounded-2xl overflow-hidden border border-gray-200 shadow-2xl shadow-blue-100/40 bg-white">
              {/* Browser chrome bar */}
              <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
                <div className="ml-4 flex-1 h-6 rounded-md bg-gray-200/60 flex items-center px-3">
                  <span className="text-xs text-gray-400">medvoice.ai/dashboard</span>
                </div>
              </div>
              {/* App preview area */}
              <div className="p-6 bg-gradient-to-br from-slate-50 to-blue-50 min-h-[280px] sm:min-h-[360px] flex flex-col gap-4">
                {/* Fake dashboard header */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="h-5 w-32 rounded-md bg-slate-200 mb-2" />
                    <div className="h-3 w-24 rounded bg-slate-100" />
                  </div>
                  <div className="h-9 w-36 rounded-xl bg-blue-600/20 border border-blue-200" />
                </div>
                {/* Fake doctor cards row */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-2">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-gray-200 bg-white p-4 flex flex-col items-center gap-2 shadow-sm"
                    >
                      <div className="h-14 w-14 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 border-2 border-blue-200" />
                      <div className="h-3 w-20 rounded bg-slate-200" />
                      <div className="h-2 w-28 rounded bg-slate-100" />
                      <div className="h-2 w-24 rounded bg-slate-100" />
                    </div>
                  ))}
                </div>
                {/* Fake wave indicator */}
                <div className="flex items-center gap-2 mt-auto bg-blue-600 rounded-xl px-4 py-3 max-w-xs mx-auto sm:mx-0">
                  <div className="flex gap-0.5 items-end h-5">
                    {[3, 5, 7, 5, 3, 7, 4].map((h, i) => (
                      <span
                        key={i}
                        className="w-1 rounded-full bg-white/80 animate-pulse"
                        style={{ height: `${h * 3}px`, animationDelay: `${i * 80}ms` }}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-white">Listening to your symptoms…</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Stats bar ───────────────────────────────────── */}
      <section className="border-y border-gray-100 bg-gray-50 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {[
              { value: "10+", label: "Specialist doctors" },
              { value: "24/7", label: "Availability" },
              { value: "< 5s", label: "Response time" },
              { value: "100%", label: "Private & secure" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1 text-center">
                <dt className="text-2xl font-bold text-blue-600 sm:text-3xl">{stat.value}</dt>
                <dd className="text-sm text-gray-500">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ─── Features ────────────────────────────────────── */}
      <section id="features" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <span className="text-sm font-semibold uppercase tracking-widest text-blue-600">Features</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Healthcare, redefined
            </h2>
            <p className="mt-4 text-base text-gray-500 sm:text-lg">
              Everything you need for smart, accessible, and private health consultations.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="group rounded-2xl border border-gray-100 bg-white p-6 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-50 transition-all duration-200"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-100 transition-colors">
                  <f.icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="text-base font-semibold text-gray-900">{f.title}</h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How it works ────────────────────────────────── */}
      <section id="how-it-works" className="bg-gray-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <span className="text-sm font-semibold uppercase tracking-widest text-blue-600">How it works</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Consultation in 4 steps
            </h2>
            <p className="mt-4 text-sm text-gray-500 sm:text-base">
              From sign-up to advice in minutes — no waiting rooms, no appointments.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <div key={step.num} className="relative flex flex-col">
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div
                    aria-hidden
                    className="absolute top-6 left-[calc(50%+28px)] right-0 hidden lg:block h-px bg-gradient-to-r from-blue-200 to-transparent"
                  />
                )}
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white text-sm font-bold shadow-md shadow-blue-200 mb-4 flex-shrink-0">
                  {step.num}
                </div>
                <h3 className="text-base font-semibold text-gray-900">{step.title}</h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Specialists preview ─────────────────────────── */}
      <section id="doctors" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <span className="text-sm font-semibold uppercase tracking-widest text-blue-600">Specialists</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Meet your AI doctors
            </h2>
            <p className="mt-4 text-sm text-gray-500 sm:text-base">
              10 specialist AI doctors ready to help you with your health concerns.
            </p>
          </div>
          <div className="grid gap-5 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {AIDoctorAgents.slice(0, 5).map((doc) => (
              <div
                key={doc.id}
                className="group flex flex-col items-center rounded-2xl border border-gray-100 bg-white p-5 hover:border-blue-200 hover:shadow-md transition-all duration-200 cursor-pointer"
              >
                <div className="relative mb-3 h-20 w-20 overflow-hidden rounded-full ring-2 ring-gray-100 group-hover:ring-blue-200 transition-all">
                  <Image
                    src={doc.image}
                    alt={doc.specialist}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-center text-sm font-semibold text-gray-900">{doc.specialist}</h3>
                <p className="mt-1 text-center text-xs text-gray-500 line-clamp-2">{doc.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors duration-150 shadow-sm"
            >
              View all specialists <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Testimonial CTA strip ───────────────────────── */}
      <section className="bg-blue-600 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <blockquote className="mx-auto max-w-2xl text-xl font-semibold text-white leading-relaxed">
            &ldquo;I got instant clarity on my symptoms at 2 AM. The AI dermatologist asked the right questions and
            suggested I see a doctor within 48 hrs — which turned out to be exactly right.&rdquo;
          </blockquote>
          <p className="mt-4 text-sm text-blue-200">— Sarah M., verified user</p>
          <Link
            href="/sign-up"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-blue-600 hover:bg-blue-50 transition-colors duration-150 shadow-md"
          >
            Try MediVoice AI free <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ─── Footer ──────────────────────────────────────── */}
      <footer className="border-t border-gray-100 bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
                <Stethoscope className="h-4 w-4" strokeWidth={1.75} />
              </div>
              <span className="font-semibold text-gray-900">
                Medi<span className="text-blue-600">Voice</span>
              </span>
            </Link>
            <p className="text-xs text-gray-400">
              © {new Date().getFullYear()} MediVoice AI. Not a substitute for professional medical advice.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}