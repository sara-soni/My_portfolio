import { motion } from 'framer-motion'
import { Trophy, Laptop, Rocket, Download, GraduationCap, Briefcase, Award, BadgeCheck } from 'lucide-react'
import Reveal from '../components/Reveal'
import { usePortfolio } from '../context/PortfolioContext'

export default function Resume() {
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

      <header className="flex flex-col items-center justify-between gap-10 pt-12 text-center md:flex-row md:text-left">
        <div className="space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-7xl"
          >
            My <span className="text-gradient">Resume</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400"
          >
            Explore my digital resume below or download the high-fidelity PDF version for your records.
          </motion.p>
        </div>

        <motion.a
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          href={profile.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-primary group px-10 py-5"
        >
          <Download size={20} className="transition-transform group-hover:-translate-y-1" />
          Download PDF
        </motion.a>
      </header>

      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal className="glass-card p-8 sm:p-10">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400">
              <Award size={22} />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Achievements</h2>
          </div>

          <div className="space-y-7">
            <div className="flex gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-slate-100 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
                <Trophy size={24} className="text-amber-500" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">DSA Expert</h3>
                <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
                  Strong foundation in data structures and competitive programming patterns.
                </p>
              </div>
            </div>
            <div className="flex gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-slate-100 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
                <Laptop size={24} className="text-violet-500" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Full Stack Proficiency</h3>
                <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
                  Successfully built and deployed multiple responsive web applications at scale.
                </p>
              </div>
            </div>
            <div className="flex gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-slate-100 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
                <Rocket size={24} className="text-emerald-500" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Rapid Learner</h3>
                <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
                  Proven ability to adapt to new technologies and ship high-quality features quickly.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="space-y-10">
          <div className="glass-card p-8 sm:p-10">
            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-900/20 dark:text-violet-400">
                <GraduationCap size={22} />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Education</h2>
            </div>
            <div className="space-y-7">
              {(about?.education || []).map((e, i) => (
                <div key={i} className="flex justify-between gap-4 border-l-2 border-slate-100 py-2 pl-6 transition-colors hover:border-violet-500 dark:border-slate-800">
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{e.degree}</h3>
                    <p className="text-base font-medium text-slate-700 dark:text-slate-300">{e.institution}</p>
                  </div>
                  <span className="shrink-0 pt-1 text-xs font-bold uppercase tracking-widest text-primary-500">{e.date}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-8 sm:p-10">
            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400">
                <Briefcase size={22} />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Internships</h2>
            </div>
            <div className="space-y-4">
              {(about?.experience || []).slice(0, 1).map((x, i) => (
                <div key={i} className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{x.role}</h3>
                  <p className="text-base font-semibold text-slate-700 dark:text-slate-300">{x.company}</p>
                  <p className="text-base italic font-medium leading-relaxed text-slate-600 dark:text-slate-400">"{x.summary}"</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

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
              <article key={`${cert.title}-${idx}`} className="rounded-2xl border border-slate-200/70 bg-white/70 p-6 dark:border-slate-700/70 dark:bg-slate-900/60">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{cert.title}</h3>
                <p className="mt-2 text-base text-slate-600 dark:text-slate-300">{cert.issuer}</p>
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
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Detailed Technical Arsenal</h2>
          <p className="text-base text-slate-700 dark:text-slate-300">A quick overview of my core technology stacks.</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {skillEntries.map(([k, arr]) => (
            <article
              key={k}
              className="rounded-3xl border border-slate-200/75 bg-white/85 p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg dark:border-slate-700/80 dark:bg-slate-900/70"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3 className="text-base font-bold tracking-tight text-slate-900 dark:text-white">{formatSkillKey(k)}</h3>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                  {(arr || []).length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {(arr || []).map((s) => (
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


