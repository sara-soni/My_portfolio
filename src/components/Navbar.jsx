import { AnimatePresence, motion } from 'framer-motion'
import {
  Briefcase,
  Code2,
  FileText,
  Home as HomeIcon,
  Mail,
  Menu,
  Sparkles,
  User,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'

const navItems = [
  { to: '/', label: 'Home', icon: HomeIcon },
  { to: '/about', label: 'About', icon: User },
  { to: '/projects', label: 'Projects', icon: Code2 },
  { to: '/resume', label: 'Resume', icon: FileText },
  { to: '/hire-me', label: 'Hire Me', icon: Briefcase },
  { to: '/contact', label: 'Contact', icon: Mail },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <header className="fixed inset-x-0 top-4 z-50 mx-auto max-w-7xl px-4 sm:px-6">
      <div className="glass flex items-center justify-between gap-3 rounded-2xl px-3 py-2.5 sm:px-4">
        <Link to="/" className="group flex items-center gap-3 rounded-xl px-2 py-1.5 transition-colors hover:bg-white/40 dark:hover:bg-slate-900/40">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-cyan-500 text-sm font-extrabold text-white shadow-md shadow-primary-500/30">
            SS
          </span>
          <span className="hidden items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-600 dark:text-slate-300 sm:inline-flex">
            <Sparkles size={12} className="text-primary-500" />
            Portfolio
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider transition-all ${
                  isActive
                    ? 'text-primary-700 dark:text-primary-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`
              }
              end={item.to === '/'}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-xl border border-primary-200/80 bg-primary-50/90 dark:border-primary-400/30 dark:bg-primary-500/15"
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    />
                  )}
                  <item.icon size={13} strokeWidth={2.4} />
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          ))}

          <div className="ml-2 h-6 w-px bg-slate-200 dark:bg-slate-700" />
          <ThemeToggle className="ml-1 border-none bg-transparent p-1.5 shadow-none" />
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle className="border-none bg-transparent p-1.5 shadow-none" />

          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-xl border transition"
            style={{
              backgroundColor: 'var(--panel-strong)',
              borderColor: 'var(--panel-border)',
              color: 'var(--app-text)',
            }}
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            className="glass mt-3 rounded-2xl p-3 md:hidden"
          >
            <div className="grid gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
                      isActive
                        ? 'border border-primary-200/80 bg-primary-50 text-primary-700 dark:border-primary-400/30 dark:bg-primary-500/15 dark:text-primary-300'
                        : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900'
                    }`
                  }
                  end={item.to === '/'}
                >
                  <item.icon size={14} />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

