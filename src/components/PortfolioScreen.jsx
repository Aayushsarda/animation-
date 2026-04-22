import { useState } from 'react'

const PROJECTS = [
  {
    title: 'Brothers Automobile',
    blurb: 'Full-stack dealership site with live inventory, finance calc, and CMS. Built with React + Node + Postgres.',
    tag: 'Web',
    accent: '#ffc4f1',
  },
  {
    title: 'Fashion Brand',
    blurb: 'D2C storefront — motion-first landing, headless CMS, Stripe checkout, and custom lookbook editor.',
    tag: 'Commerce',
    accent: '#9ad4ff',
  },
  {
    title: 'AI Tools',
    blurb: 'Internal LLM ops suite — evals, prompt caching pipelines, and agent orchestration with cost telemetry.',
    tag: 'AI',
    accent: '#b8ffc9',
  },
]

const SKILLS = [
  'Web Development',
  'AI / ML',
  'Automotive Diagnostics',
  'React · Three.js',
  'Python · Node',
  'System Design',
]

export default function PortfolioScreen() {
  const [tab, setTab] = useState('work')

  return (
    <div
      className="relative w-full h-full overflow-y-scroll font-sans text-slate-100"
      style={{
        background:
          'radial-gradient(120% 80% at 20% 0%, #231a5c 0%, #120c32 55%, #080615 100%)',
      }}
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(255,255,255,0.7) 0px, rgba(255,255,255,0.7) 1px, transparent 1px, transparent 3px)',
        }}
      />
      <div className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(70% 45% at 50% 110%, rgba(140,160,255,0.18), transparent 60%)',
        }}
      />

      <div className="relative px-10 py-8 space-y-8">
        <header className="space-y-2 fade-in">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.35em] text-[#a8b8ff]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8affb0] animate-pulse" />
            online · portfolio · v1
          </div>
          <h1 className="text-5xl font-extrabold leading-tight">
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(90deg, #ffc4f1 0%, #b8b4ff 50%, #9ad4ff 100%)',
              }}
            >
              Aayush Sarda
            </span>
          </h1>
          <p className="text-base text-slate-300 leading-relaxed max-w-[520px]">
            Full-stack developer building thoughtful web experiences at the intersection of
            <span className="text-[#ffc4f1]"> design</span>,
            <span className="text-[#9ad4ff]"> AI tooling</span>, and
            <span className="text-[#b8ffc9]"> automotive</span>.
          </p>
        </header>

        <nav className="flex gap-1 border-b border-white/10 fade-in">
          {[
            { id: 'work', label: 'Work' },
            { id: 'skills', label: 'Skills' },
            { id: 'contact', label: 'Contact' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 text-sm transition-colors border-b-2 -mb-px ${
                tab === t.id
                  ? 'text-white border-[#ffc4f1]'
                  : 'text-slate-400 hover:text-slate-200 border-transparent'
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>

        {tab === 'work' && (
          <section className="space-y-3 fade-in">
            {PROJECTS.map((p) => (
              <ProjectCard key={p.title} {...p} />
            ))}
          </section>
        )}

        {tab === 'skills' && (
          <section className="fade-in">
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1.5 rounded-full text-xs bg-white/5 text-slate-200 border border-white/10 hover:bg-white/10 transition"
                >
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { k: '5+', v: 'Years shipping' },
                { k: '30+', v: 'Projects' },
                { k: '∞', v: 'Cups of coffee' },
              ].map((s) => (
                <div key={s.v} className="rounded-xl bg-white/5 border border-white/10 py-4">
                  <div className="text-2xl font-bold text-white">{s.k}</div>
                  <div className="text-[11px] uppercase tracking-widest text-slate-400 mt-0.5">
                    {s.v}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {tab === 'contact' && (
          <section className="space-y-4 fade-in">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-[11px] uppercase tracking-widest text-slate-400">Email</div>
              <a
                href="mailto:aayush06sarda@gmail.com"
                className="text-lg text-white hover:text-[#ffc4f1] transition"
              >
                aayush06sarda@gmail.com
              </a>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <SocialCard label="GitHub" handle="@aayushsarda" />
              <SocialCard label="LinkedIn" handle="/in/aayushsarda" />
            </div>
            <p className="text-xs text-slate-400 pt-2">
              Open to freelance, collaborations, and full-time roles in product engineering.
            </p>
          </section>
        )}

        <footer className="pt-4 text-[10px] uppercase tracking-[0.3em] text-slate-500 text-center">
          built with react three fiber · no spline runtime
        </footer>
      </div>
    </div>
  )
}

function ProjectCard({ title, blurb, tag, accent }) {
  return (
    <div
      className="group p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition cursor-pointer"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold text-white text-[15px] group-hover:translate-x-0.5 transition">
          {title}
        </h3>
        <span
          className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full border"
          style={{ color: accent, borderColor: `${accent}55` }}
        >
          {tag}
        </span>
      </div>
      <p className="text-[13px] text-slate-300 leading-relaxed mt-1.5">{blurb}</p>
    </div>
  )
}

function SocialCard({ label, handle }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-3 hover:bg-white/10 transition cursor-pointer">
      <div className="text-[10px] uppercase tracking-widest text-slate-400">{label}</div>
      <div className="text-sm text-white mt-0.5">{handle}</div>
    </div>
  )
}
