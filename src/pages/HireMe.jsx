import { Code2, Check, Rocket, Zap, Heart, Target, Briefcase, MapPin, BadgeCheck } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { usePortfolio } from '../context/PortfolioContext'

export default function HireMe() {
  const {
    data: { skills, about },
  } = usePortfolio()

  const skillEntries = Object.entries(skills || {})
  const certifications = about?.certifications || []

  function formatSkillKey(key) {
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (c) => c.toUpperCase())
      .trim()
  }

  const benefits = [
    {
      title: 'React Expert',
      desc: 'Strong fundamentals with clean component architecture.',
      icon: Code2,
    },
    {
      title: 'Full Stack Lite',
      desc: 'Backend basics (Node/Express) + API integration.',
      icon: Zap,
    },
    {
      title: 'Problem Solver',
      desc: 'Solid foundation in DSA and algorithm practice.',
      icon: Target,
    },
    {
      title: 'UX Focused',
      desc: 'Responsive, accessible, and performant by default.',
      icon: Heart,
    },
  ]

  return (
    <div className="relative space-y-24 pb-20 sm:space-y-28">
      <div className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[500px] w-full -translate-x-1/2 overflow-hidden blur-3xl opacity-20 dark:opacity-30">
        <div className="absolute left-1/4 top-0 h-96 w-96 animate-pulse rounded-full bg-primary-400 mix-blend-multiply filter blur-3xl" />
        <div className="absolute right-1/4 top-0 h-96 w-96 animate-pulse rounded-full bg-violet-400 mix-blend-multiply filter blur-3xl delay-700" />
      </div>

      <header className="space-y-8 pt-12 text-center md:text-left">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-7xl"
        >
          Hire <span className="text-gradient">Me</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mx-auto max-w-2xl text-lg text-slate-700 dark:text-slate-300 md:mx-0"
        >
          I help teams ship polished, fast, and maintainable web experiences.
          Currently available for freelance projects and internship roles.
        </motion.p>
      </header>

      <Reveal className="grid gap-12 lg:grid-cols-3">
        <div className="glass-card p-10 lg:col-span-2">
          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400">
              <Rocket size={20} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Why Work With Me</h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            {benefits.map((b, i) => (
              <div key={i} className="group space-y-3">
                <h3 className="flex items-center gap-3 text-lg font-bold text-slate-900 transition-colors group-hover:text-primary-500 dark:text-white">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-100 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  {b.title}
                </h3>
                <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card flex flex-col justify-between border-primary-500/20 p-10 dark:border-primary-500/10">
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Availability</h2>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                  <Briefcase size={18} />
                  <span className="text-sm font-semibold">Freelance</span>
                </div>
                <span className="rounded-full bg-green-50 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-green-600 dark:bg-green-900/20 dark:text-green-400">
                  Available
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                  <Target size={18} />
                  <span className="text-sm font-semibold">Internship</span>
                </div>
                <span className="rounded-full bg-primary-50 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-primary-600 dark:bg-primary-900/20 dark:text-primary-400">
                  Open Now
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                  <MapPin size={18} />
                  <span className="text-sm font-semibold">Location</span>
                </div>
                <span className="text-sm font-bold text-slate-900 dark:text-white">Remote / On-site</span>
              </div>
            </div>
          </div>
          <Link to="/contact" className="btn-primary mt-12 w-full py-5 text-center">
            Start a Conversation
          </Link>
        </div>
      </Reveal>

      {certifications.length > 0 && (
        <Reveal className="glass-card p-8 sm:p-10">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400">
              <BadgeCheck size={22} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Certifications</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {certifications.map((cert, idx) => (
              <article key={`${cert.title}-${idx}`} className="rounded-2xl border border-slate-200/70 bg-white/80 p-6 dark:border-slate-700/70 dark:bg-slate-900/60">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{cert.title}</h3>
                <p className="mt-2 text-base text-slate-700 dark:text-slate-300">{cert.issuer}</p>
                <p className="mt-1 text-sm font-semibold text-slate-600 dark:text-slate-400">{cert.date}</p>
                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex text-sm font-bold text-primary-600 hover:text-primary-700 dark:text-primary-400"
                  >
                    View Credential
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </Reveal>
      )}

      <Reveal className="space-y-7">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Technical Arsenal</h2>
          <p className="text-base text-slate-600 dark:text-slate-300">
            Key technologies I use to deliver production-ready products.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {skillEntries.map(([k, arr]) => (
            <article
              key={k}
              className="rounded-3xl border border-slate-200/75 bg-white/85 p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg dark:border-slate-700/80 dark:bg-slate-900/70"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3 className="text-base font-bold tracking-tight text-slate-900 dark:text-white">{formatSkillKey(k)}</h3>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {(arr || []).length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {(arr || []).slice(0, 8).map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-primary-200 bg-primary-50 px-3.5 py-1.5 text-sm font-medium text-primary-700 dark:border-primary-400/35 dark:bg-primary-500/12 dark:text-primary-200"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </div>
  )
}

