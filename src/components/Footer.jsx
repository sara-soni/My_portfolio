import { Code, Github, Linkedin, Mail, Twitter } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePortfolio } from '../context/PortfolioContext'

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  email: Mail,
  leetcode: Code,
}

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/resume', label: 'Resume' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  const {
    data: { profile },
  } = usePortfolio()

  return (
    <footer className="mt-20 border-t border-slate-200/80 bg-slate-100/80 py-8 backdrop-blur-sm dark:border-slate-800/80 dark:bg-slate-900/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
          <div className="text-center md:text-left">
            <p className="text-lg font-bold text-slate-900 dark:text-white">Sara Soni</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">Full Stack Developer</p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {quickLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-primary-600 dark:text-slate-300 dark:hover:text-primary-400"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {Object.entries(profile.links).map(([key, url]) => {
              if (!url) return null
              const Icon = iconMap[key.toLowerCase()] || Mail
              return (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:border-primary-300 hover:text-primary-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-primary-400/40 dark:hover:text-primary-400"
                  aria-label={key}
                >
                  <Icon size={16} />
                </a>
              )
            })}
          </div>
        </div>

        <div className="border-t border-slate-300/80 pt-4 text-center text-xs text-slate-600 dark:border-slate-700/80 dark:text-slate-400">
          &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

