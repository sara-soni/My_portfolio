import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Award, Download, Github, Terminal, ExternalLink } from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'

export default function Home() {
  const {
    data: { profile, projects, skills, about },
  } = usePortfolio()

  const featured = (projects || []).slice(0, 3)
  const skillEntries = Object.entries(skills || {}).slice(0, 4)
  const certifications = (about?.certifications || []).slice(0, 4)

  const fullName = useMemo(() => profile.name || 'Sara Soni', [profile.name])
  const [typedName, setTypedName] = useState('')

  useEffect(() => {
    setTypedName('')
    let idx = 0
    const timer = setInterval(() => {
      idx += 1
      setTypedName(fullName.slice(0, idx))
      if (idx >= fullName.length) clearInterval(timer)
    }, 85)

    return () => clearInterval(timer)
  }, [fullName])

  const isTyping = typedName.length < fullName.length

  const stats = [
    { label: 'Projects', value: `${(projects || []).length}+` },
    { label: 'Certifications', value: `${(about?.certifications || []).length}+` },
    { label: 'Status', value: 'Open to Work' },
  ]

  function formatSkillKey(key) {
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (c) => c.toUpperCase())
      .trim()
  }

  return (
    <div className="relative space-y-20 pb-20 sm:space-y-24">
      <div className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[500px] w-full -translate-x-1/2 overflow-hidden blur-3xl opacity-20 dark:opacity-30">
        <div className="absolute left-1/4 top-0 h-96 w-96 animate-pulse rounded-full bg-primary-400 mix-blend-multiply filter blur-3xl" />
        <div className="absolute right-1/4 top-0 h-96 w-96 animate-pulse rounded-full bg-cyan-400 mix-blend-multiply filter blur-3xl delay-700" />
      </div>

      <section className="grid gap-10 pt-10 md:gap-12 lg:grid-cols-[1.08fr_.92fr] lg:items-center">
        <div className="order-2 space-y-7 lg:order-1">

          <div className="space-y-2">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="name-stylish text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
            >
              <span className="flowing-name">{typedName || '\u00A0'}</span>
              {isTyping ? <span className="name-cursor" aria-hidden="true" /> : null}
            </motion.h1>

            {isTyping ? (
              <p className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Loading
                <span className="animate-pulse">.</span>
                <span className="animate-pulse [animation-delay:180ms]">.</span>
                <span className="animate-pulse [animation-delay:360ms]">.</span>
              </p>
            ) : null}

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl font-semibold text-slate-700 dark:text-slate-300 sm:text-2xl"
            >
              {profile.title}
            </motion.p>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg"
          >
            I build fast, accessible, and scalable web apps with modern JavaScript stacks.
            I enjoy turning complex problems into clean, delightful user experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.32 }}
            className="inline-flex items-center rounded-full border border-primary-200 bg-primary-50/80 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-widest text-primary-700 dark:border-primary-400/30 dark:bg-primary-500/10 dark:text-primary-300"
          >
            Available for freelance / internship
          </motion.div>

          <div className="flex flex-wrap gap-2.5">
            {stats.map((item) => (
              <span
                key={item.label}
                className="rounded-full border border-slate-200/80 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700/70 dark:bg-slate-900/65 dark:text-slate-300"
              >
                {item.value} {item.label}
              </span>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-3"
          >
            <Link to="/projects" className="btn-primary px-8 py-3.5 text-[14px]">
              View Projects
            </Link>
            <a href={profile.resumeUrl} className="btn-secondary px-8 py-3.5 text-[14px]">
              <Download size={16} /> Download Resume
            </a>
            <Link to="/hire-me" className="btn-secondary px-8 py-3.5 text-[14px]">
              Hire Me
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap items-center gap-2.5 pt-1"
          >
            {Object.entries(profile.links).map(([key, url]) => {
              if (!url) return null
              const lower = key.toLowerCase()
              const Icon = lower === 'github' ? Github : Terminal
              return (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.13em] text-slate-700 transition-all hover:-translate-y-0.5 hover:border-primary-300 hover:text-primary-700 dark:border-slate-700/70 dark:bg-slate-900/65 dark:text-slate-300 dark:hover:border-primary-400/40 dark:hover:text-primary-300"
                >
                  <Icon size={13} className="opacity-85" />
                  <span>{key}</span>
                  <ExternalLink size={11} className="opacity-60 transition-opacity group-hover:opacity-100" />
                </a>
              )
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 }}
          className="order-1 mx-auto flex w-full max-w-[360px] items-end justify-center md:max-w-[500px] lg:order-2 lg:justify-end"
        >
          <div className="relative h-[360px] w-full md:h-[460px]">
            <img
              src={profile.hero3dGirl || '/hero-girl.png'}
              alt="Hero portrait"
              className="absolute bottom-0 right-0 h-full w-full object-contain"
              loading="lazy"
              draggable="false"
            />
          </div>
        </motion.div>
      </section>

      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Skills</h2>
          <Link to="/about" className="text-sm font-bold text-slate-500 transition hover:text-primary-500">
            See more
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillEntries.map(([key, items]) => (
            <div key={key} className="glass-card rounded-2xl p-5">
              <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                {formatSkillKey(key)}
              </h4>
              <div className="flex flex-wrap gap-2">
                {(items || []).slice(0, 4).map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {certifications.length > 0 && (
        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400">
                <Award size={18} />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Certifications</h2>
            </div>
            <Link to="/resume" className="text-sm font-bold text-slate-500 transition hover:text-primary-500">
              See more
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {certifications.map((cert, idx) => (
              <article key={`${cert.title}-${idx}`} className="glass-card rounded-2xl p-5 sm:p-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{cert.title}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{cert.issuer}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{cert.date}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="space-y-8 pb-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Featured Projects</h2>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-600 transition hover:text-primary-700 dark:text-primary-400"
          >
            See more <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {featured.map((p) => (
            <motion.div whileHover={{ y: -4 }} key={p.id} className="glass-card overflow-hidden rounded-2xl">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={p.imageUrl}
                  alt={p.title}
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{p.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{p.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="glass-card relative overflow-hidden rounded-[28px] px-5 py-12 text-center sm:px-8 sm:py-14">
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-6">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
            Ready to bring your <span className="text-gradient">ideas to life?</span>
          </h2>
          <p className="max-w-2xl text-base text-slate-600 dark:text-slate-300 sm:text-lg">
            I am currently looking for new opportunities and would love to hear about your project or team.
          </p>
          <Link to="/contact" className="btn-primary px-9 py-3.5 text-[14px]">
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  )
}

