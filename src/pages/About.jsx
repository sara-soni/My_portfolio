import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, Heart, Code2, Award } from 'lucide-react'
import Reveal from '../components/Reveal'
import { usePortfolio } from '../context/PortfolioContext'

function SkillGroup({ title, items }) {
  return (
    <div className="glass-card group relative overflow-hidden rounded-[28px] p-7">
      <p className="text-xs font-bold uppercase tracking-widest text-slate-400 transition-colors group-hover:text-primary-500">
        {title}
      </p>
      <div className="mt-6 flex flex-wrap gap-2.5">
        {(items || []).map((s) => (
          <span key={s} className="chip">
            {s}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function About() {
  const {
    data: { profile, skills, about },
  } = usePortfolio()

  const skillEntries = Object.entries(skills || {})
  const certifications = about?.certifications || []

  function formatSkillKey(key) {
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (c) => c.toUpperCase())
      .trim()
  }

  return (
    <div className="relative space-y-24 pb-20 sm:space-y-28">
      <div className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[500px] w-full -translate-x-1/2 overflow-hidden blur-3xl opacity-20 dark:opacity-30">
        <div className="absolute left-1/4 top-0 h-96 w-96 animate-pulse rounded-full bg-primary-400 mix-blend-multiply filter blur-3xl" />
        <div className="absolute right-1/4 top-0 h-96 w-96 animate-pulse rounded-full bg-violet-400 mix-blend-multiply filter blur-3xl delay-700" />
      </div>

      <Reveal className="space-y-8 pt-12 text-center md:text-left">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-7xl"
        >
          About <span className="text-gradient">Me</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mx-auto max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-400 md:mx-0"
        >
          {about?.introduction || profile.intro}
        </motion.p>
      </Reveal>

      <div className="grid gap-14 lg:grid-cols-2">
        <Reveal className="space-y-10">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400">
              <Briefcase size={20} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Experience</h2>
          </div>

          <div className="relative space-y-8 pl-8">
            <div className="absolute left-0 top-0 h-full w-px bg-slate-200 dark:bg-slate-800" />
            {(about?.experience || []).map((x, idx) => (
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} key={idx} className="relative">
                <div className="absolute -left-[37px] top-1.5 h-4 w-4 rounded-full border-4 border-white bg-primary-500 shadow-sm dark:border-slate-950" />
                <div className="glass-card p-7 transition-colors hover:border-primary-500/30">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-4">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{x.role}</h3>
                    <span className="rounded-full bg-primary-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary-600 dark:bg-primary-900/20 dark:text-primary-400">
                      {x.date}
                    </span>
                  </div>
                  <p className="mb-4 text-base font-semibold text-slate-500 dark:text-slate-400">{x.company}</p>
                  <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">{x.summary}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Reveal>

        <div className="space-y-14">
          <Reveal className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-900/20 dark:text-violet-400">
                <GraduationCap size={20} />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Education</h2>
            </div>

            <div className="space-y-5">
              {(about?.education || []).map((e, idx) => (
                <div key={idx} className="glass-card p-7 transition-colors hover:border-violet-500/30">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{e.degree}</h3>
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-400">{e.date}</span>
                  </div>
                  <p className="text-base font-medium text-slate-500 dark:text-slate-400">{e.institution}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400">
                <Heart size={20} />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Interests</h2>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {(about?.hobbies || []).map((h, idx) => (
                <article
                  key={h}
                  className="rounded-2xl border border-slate-200/75 bg-white/80 px-4 py-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-slate-700/70 dark:bg-slate-900/65"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-100 text-xs font-bold text-rose-700 dark:bg-rose-900/30 dark:text-rose-300">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-base font-semibold text-slate-800 dark:text-slate-100">{h}</p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {certifications.length > 0 && (
        <Reveal className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400">
              <Award size={20} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Certifications</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {certifications.map((cert, idx) => (
              <article key={`${cert.title}-${idx}`} className="glass-card rounded-3xl p-7">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{cert.title}</h3>
                <p className="mt-2 text-base text-slate-600 dark:text-slate-300">{cert.issuer}</p>
                <p className="mt-1 text-sm font-semibold text-slate-400">{cert.date}</p>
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

      <Reveal className="space-y-10">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
            <Code2 size={20} />
          </div>
          <h2 className="w-full text-center text-3xl font-bold text-slate-900 dark:text-white md:text-left">Technical Expertise</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillEntries.map(([k, arr]) => (
            <SkillGroup key={k} title={formatSkillKey(k)} items={arr} />
          ))}
        </div>
      </Reveal>
    </div>
  )
}


