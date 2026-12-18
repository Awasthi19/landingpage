import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Blocks,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Mail,
  MapPin,
  Network,
  Quote,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Sushil Awasthi — Founder, PSI Technologies",
  description:
    "Meet Sushil Awasthi, founder of PSI Technologies, building practical software and SaaS products for organizations across Nepal.",
};

const specialties = [
  "SaaS & multi-tenant platforms",
  "Backend architecture",
  "Payments & reconciliation",
  "Digital transformation",
  "Product engineering",
  "AI & machine learning",
];

const highlights = [
  { value: "25+", label: "organizations served" },
  { value: "10+", label: "hospitality clients" },
  { value: "20+", label: "ERP components" },
  { value: "3.95", label: "engineering GPA / 4.0" },
];

export default function FounderProfile() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7fafc] text-slate-900">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[650px] bg-[radial-gradient(ellipse_at_top_right,_rgba(36,190,184,0.15),_transparent_40%),linear-gradient(135deg,#062f49_0%,#06476d_58%,#087a88_100%)]" />
      <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-7 sm:px-8 lg:px-10">
        <header className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-white" aria-label="PSI Technologies home">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-sm font-bold ring-1 ring-white/20">P</span>
            <span className="text-sm font-semibold tracking-wide">PSI <span className="font-normal text-white/70">Technologies</span></span>
          </Link>
          <Link href="/" className="text-sm text-white/80 transition hover:text-white">← Back to PSI</Link>
        </header>

        <section className="grid items-center gap-12 pb-20 pt-20 md:grid-cols-[1.15fr_.85fr] md:pb-28 md:pt-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-medium tracking-wide text-teal-100 backdrop-blur">
              <Sparkles size={14} /> FOUNDER & PRODUCT BUILDER
            </div>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl">
              Sushil<br className="hidden sm:block" /> Awasthi<span className="text-teal-300">.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-50/80 sm:text-xl">
              I build software that makes essential services work better—from community utilities to modern hospitality.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-blue-100/75">
              <span className="inline-flex items-center gap-2"><MapPin size={15} /> Kathmandu, Nepal</span>
              <span className="inline-flex items-center gap-2"><BriefcaseBusiness size={15} /> Founder, PSI Technologies</span>
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="mailto:sushilawasthi2999@gmail.com" className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#06476d] shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-teal-50">
                <Mail size={16} /> Get in touch
              </a>
              <a href="#about" className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10">
                Explore my work <ArrowDown size={16} />
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[420px]">
            <div className="absolute -inset-5 rounded-[2rem] border border-white/10" />
            <div className="relative overflow-hidden rounded-[1.6rem] border border-white/15 bg-gradient-to-br from-white/15 to-white/[0.04] p-7 shadow-2xl shadow-[#001e30]/30 backdrop-blur-xl sm:p-9">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-teal-200">Building at PSI</span>
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_16px_rgba(110,231,183,.8)]" />
              </div>
              <div className="my-10 grid aspect-square place-items-center rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_50%_35%,rgba(66,213,197,.2),transparent_56%),linear-gradient(145deg,rgba(255,255,255,.1),rgba(255,255,255,.02))]">
                <div className="relative grid h-40 w-40 place-items-center rounded-full border border-teal-200/20 bg-[#063d5b]/70 shadow-[0_0_70px_rgba(41,211,190,.12)]">
                  <div className="absolute inset-3 rounded-full border border-dashed border-white/15" />
                  <span className="bg-gradient-to-br from-white via-teal-100 to-teal-300 bg-clip-text text-6xl font-semibold tracking-tighter text-transparent">SA</span>
                  <span className="absolute -right-1 top-6 grid h-9 w-9 place-items-center rounded-xl bg-teal-300 text-[#063d5b] shadow-lg"><Code2 size={18} /></span>
                  <span className="absolute -bottom-1 left-3 grid h-9 w-9 place-items-center rounded-xl bg-white/15 text-white ring-1 ring-white/20"><Network size={17} /></span>
                </div>
              </div>
              <p className="text-lg font-medium text-white">Turning complex workflows into useful products.</p>
              <p className="mt-2 text-sm leading-6 text-blue-100/65">Software, systems, and a little persistence.</p>
            </div>
            <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-white/15 bg-[#082f47]/90 px-4 py-3 text-sm text-white shadow-xl sm:block">
              <span className="font-semibold text-teal-200">Nepal</span><span className="text-white/60"> · building for real-world needs</span>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_18px_60px_-35px_rgba(4,50,73,.25)] sm:grid-cols-4 sm:p-6">
          {highlights.map((item) => (
            <div key={item.label} className="px-3 py-3 sm:px-5">
              <p className="text-3xl font-semibold tracking-tight text-[#06476d]">{item.value}</p>
              <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">{item.label}</p>
            </div>
          ))}
        </section>

        <section id="about" className="grid gap-14 py-24 md:grid-cols-[.8fr_1.2fr] md:py-32">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-teal-700">A little about me</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl">Technology should solve a real problem.</h2>
            <div className="mt-7 h-1 w-14 rounded-full bg-gradient-to-r from-teal-500 to-blue-600" />
          </div>
          <div className="space-y-5 text-base leading-8 text-slate-600">
            <p>I’m the founder and lead software engineer at <strong className="font-semibold text-slate-900">PSI Technologies</strong>, where I lead products from the first conversation through architecture, development, launch, and ongoing support.</p>
            <p>My work focuses on organizations that have been left with manual processes. Our platforms help electricity distribution centers and water cooperatives manage billing, meter reading, collections, and finance. I also lead Ripple, a hospitality platform bringing point of sale, inventory, and live kitchen workflows together.</p>
            <p>I enjoy the details behind dependable products: thoughtful data isolation, reliable payments, useful interfaces, and systems that keep working when connectivity is limited.</p>
            <a href="https://github.com/Awasthi19" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 pt-1 text-sm font-semibold text-[#087a88] hover:text-[#06476d]">More about my work <ArrowDownRight size={16} /></a>
          </div>
        </section>

        <section className="rounded-3xl bg-[#082f47] px-6 py-10 text-white sm:px-10 sm:py-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-teal-300">What I work on</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">From idea to reliable software.</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-blue-100/65">A practical mix of product thinking, engineering depth, and hands-on delivery.</p>
          </div>
          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {specialties.map((item, index) => (
              <div key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.045] px-4 py-4 text-sm text-blue-50/90">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-teal-300/10 text-teal-200">{index % 2 ? <Blocks size={16} /> : <Code2 size={16} />}</span>{item}
              </div>
            ))}
          </div>
        </section>

        <section className="py-24 md:py-28">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div><p className="text-xs font-semibold uppercase tracking-[.2em] text-teal-700">Selected work</p><h2 className="mt-3 text-3xl font-semibold tracking-tight">Products with purpose.</h2></div>
            <span className="hidden text-sm text-slate-400 sm:block">Built in Nepal · Serving organizations across Nepal</span>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="group rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60 sm:p-8">
              <div className="flex items-start justify-between"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#e7f4f8] text-[#06476d]"><Network size={20} /></span><ArrowUpRight size={19} className="text-slate-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-teal-700" /></div>
              <p className="mt-7 text-xs font-semibold uppercase tracking-[.18em] text-teal-700">Utilities · SaaS ERP</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">Sparsh Suite</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">A multi-tenant platform for community electricity and water organizations, bringing billing, meter reading, collections, finance, and administration into one system.</p>
              <p className="mt-6 border-t border-slate-100 pt-4 text-xs font-medium text-slate-400">Java · Spring Boot · PostgreSQL · WebSocket</p>
            </article>
            <article className="group rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/60 sm:p-8">
              <div className="flex items-start justify-between"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#e7f4f8] text-[#06476d]"><BriefcaseBusiness size={20} /></span><ArrowUpRight size={19} className="text-slate-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-teal-700" /></div>
              <p className="mt-7 text-xs font-semibold uppercase tracking-[.18em] text-teal-700">Hospitality · POS</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">Ripple HMS</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">A hospitality management platform for point of sale, billing, inventory, and finance, with live order tracking between the front of house and kitchen.</p>
              <p className="mt-6 border-t border-slate-100 pt-4 text-xs font-medium text-slate-400">Laravel · Inertia.js · React · WebSocket</p>
            </article>
          </div>
        </section>

        <section className="grid gap-8 border-t border-slate-200 py-12 md:grid-cols-2">
          <div className="flex gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-[#06476d] shadow-sm ring-1 ring-slate-200"><GraduationCap size={20} /></span><div><p className="text-xs font-semibold uppercase tracking-[.17em] text-teal-700">Education</p><h3 className="mt-2 font-semibold text-slate-900">B.E. Computer Engineering</h3><p className="mt-1 text-sm leading-6 text-slate-500">Kathmandu University · CGPA 3.95/4.0<br />Student exchange, IIT Palakkad</p></div></div>
          <div className="flex gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-[#06476d] shadow-sm ring-1 ring-slate-200"><Quote size={19} /></span><div><p className="text-xs font-semibold uppercase tracking-[.17em] text-teal-700">Research</p><h3 className="mt-2 font-semibold text-slate-900">IEEE OPTIMA 2025</h3><p className="mt-1 text-sm leading-6 text-slate-500">First-author publication on transformer-based speech event detection for speech-guided robot navigation.</p></div></div>
        </section>

        <footer className="mt-8 flex flex-col justify-between gap-5 rounded-2xl bg-gradient-to-r from-[#06476d] to-[#087a88] p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div><p className="text-xs font-semibold uppercase tracking-[.18em] text-teal-100/80">Have a problem worth solving?</p><p className="mt-2 text-xl font-semibold">Let’s build something useful.</p></div>
          <div className="flex flex-wrap gap-3">
            <a href="mailto:sushilawasthi2999@gmail.com" className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#06476d] hover:bg-teal-50"><Mail size={15} /> Email me</a>
            <a href="https://www.linkedin.com/in/sushil-awasthi-0351352ab" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10">LinkedIn <ArrowUpRight size={15} /></a>
          </div>
        </footer>
        <div className="pt-7 text-center text-xs text-slate-400">© {new Date().getFullYear()} Sushil Awasthi · PSI Technologies</div>
      </div>
    </main>
  );
}
