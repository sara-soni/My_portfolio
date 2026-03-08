import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import ProjectCard from '../components/ProjectCard'
import Reveal from '../components/Reveal'
import { usePortfolio } from '../context/PortfolioContext'
import { Filter, Layers } from 'lucide-react'

export default function Projects() {
  const {
    data: { projects },
  } = usePortfolio()

  const safeProjects = projects || []

  const allTech = useMemo(() => {
    const set = new Set()
    safeProjects.forEach((p) => p.tech.forEach((t) => set.add(t)))
    return ['All', ...Array.from(set).sort((a, b) => a.localeCompare(b))]
  }, [safeProjects])

  const [filter, setFilter] = useState('All')

  const filtered = useMemo(() => {
    if (filter === 'All') return safeProjects
    return safeProjects.filter((p) => p.tech.includes(filter))
  }, [filter, safeProjects])

  return (
    <div className="relative space-y-24 pb-20">
      {/* Dynamic Background Elements */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[500px] w-full -translate-x-1/2 overflow-hidden blur-3xl opacity-20 dark:opacity-30">
        <div className="absolute left-1/4 top-0 h-96 w-96 animate-pulse rounded-full bg-primary-400 mix-blend-multiply filter blur-3xl" />
        <div className="absolute right-1/4 top-0 h-96 w-96 animate-pulse rounded-full bg-violet-400 mix-blend-multiply filter blur-3xl delay-700" />
      </div>

      <Reveal className="space-y-8 pt-12">
        <div className="space-y-4">
           <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-7xl"
          >
            My <span className="text-gradient">Projects</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="max-w-2xl text-lg text-slate-600 dark:text-slate-400"
          >
            A selection of projects demonstrating my work across UI, APIs, and
            problem-solving.
          </motion.p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
           <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              <Filter size={18} />
           </div>
           <section className="flex flex-wrap gap-2.5">
            {allTech.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setFilter(t)}
                className={`rounded-full px-6 py-2.5 text-[11px] font-bold uppercase tracking-wider transition-all active:scale-95 ${
                  filter === t
                    ? 'bg-slate-900 text-white shadow-lg dark:bg-white dark:text-slate-900'
                    : 'glass text-slate-500 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800'
                }`}
              >
                {t}
              </button>
            ))}
          </section>
        </div>
      </Reveal>

      <motion.section
        layout
        className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((p) => (
          <div key={p.id} className="relative group">
             <ProjectCard project={p} />
             {/* Subtle Glow on hover */}
             <div className="absolute -inset-2 -z-10 bg-primary-500/0 blur-xl transition-all duration-500 group-hover:bg-primary-500/5 dark:group-hover:bg-primary-500/10" />
          </div>
        ))}
      </motion.section>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
           <div className="mb-4 rounded-full bg-slate-100 p-6 dark:bg-slate-800">
              <Layers size={40} className="text-slate-300 dark:text-slate-600" />
           </div>
           <p className="text-lg font-bold text-slate-900 dark:text-white">No projects found</p>
           <p className="text-sm text-slate-500">Try selecting a different technology filter.</p>
        </div>
      )}
    </div>
  )
}

