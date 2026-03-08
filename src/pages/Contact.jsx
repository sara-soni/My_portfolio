import { motion } from 'framer-motion'
import { useState } from 'react'
import { Mail, MapPin, Check, Send, Github, Linkedin, MessageSquare, Terminal } from 'lucide-react'
import Reveal from '../components/Reveal'
import { usePortfolio } from '../context/PortfolioContext'

export default function Contact() {
  const {
    data: { profile },
  } = usePortfolio()

  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')

  const socialIcons = {
    github: Github,
    linkedin: Linkedin,
    leetcode: Terminal,
    geeksforgeeks: Terminal
  }

  function onChange(e) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  function onSubmit(e) {
    e.preventDefault()
    setStatus('sent')
    setTimeout(() => setStatus('idle'), 3000)
  }

  return (
    <div className="relative space-y-32 pb-20">
      {/* Dynamic Background Elements */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[500px] w-full -translate-x-1/2 overflow-hidden blur-3xl opacity-20 dark:opacity-30">
        <div className="absolute left-1/4 top-0 h-96 w-96 animate-pulse rounded-full bg-primary-400 mix-blend-multiply filter blur-3xl" />
        <div className="absolute right-1/4 top-0 h-96 w-96 animate-pulse rounded-full bg-violet-400 mix-blend-multiply filter blur-3xl delay-700" />
      </div>

      <Reveal className="space-y-8 pt-12 text-center md:text-left">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-7xl"
        >
          Let's <span className="text-gradient">Connect</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-400 md:mx-0"
        >
          Have a project in mind or just want to say hello? I'm always open to discussing new opportunities and creative ideas.
        </motion.p>
      </Reveal>

      <Reveal className="grid gap-16 lg:grid-cols-5">
        <motion.section
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="glass-card p-10 lg:col-span-3 border-primary-500/10"
        >
          <div className="flex items-center gap-3 mb-10">
             <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400">
                <MessageSquare size={22} />
             </div>
             <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                Send a Message
             </h2>
          </div>

          <form onSubmit={onSubmit} className="space-y-10">
            <div className="grid gap-10 sm:grid-cols-2">
              <div className="group relative">
                <input
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  required
                  className="peer w-full border-b-2 border-slate-100 bg-transparent py-4 text-sm font-medium text-slate-900 outline-none transition-all focus:border-primary-500 dark:border-slate-800 dark:text-white"
                  placeholder=" "
                />
                <label className="absolute left-0 top-4 -z-10 origin-[0] -translate-y-8 scale-90 transform text-xs font-bold uppercase tracking-widest text-slate-400 transition-all peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-8 peer-focus:scale-90 peer-focus:text-primary-500">
                  Your Full Name
                </label>
              </div>

              <div className="group relative">
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  required
                  className="peer w-full border-b-2 border-slate-100 bg-transparent py-4 text-sm font-medium text-slate-900 outline-none transition-all focus:border-primary-500 dark:border-slate-800 dark:text-white"
                  placeholder=" "
                />
                <label className="absolute left-0 top-4 -z-10 origin-[0] -translate-y-8 scale-90 transform text-xs font-bold uppercase tracking-widest text-slate-400 transition-all peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-8 peer-focus:scale-90 peer-focus:text-primary-500">
                  Email Address
                </label>
              </div>
            </div>

            <div className="group relative">
              <textarea
                name="message"
                value={form.message}
                onChange={onChange}
                required
                rows={4}
                className="peer w-full border-b-2 border-slate-100 bg-transparent py-4 text-sm font-medium text-slate-900 outline-none transition-all focus:border-primary-500 dark:border-slate-800 dark:text-white resize-none"
                placeholder=" "
              />
              <label className="absolute left-0 top-4 -z-10 origin-[0] -translate-y-8 scale-90 transform text-xs font-bold uppercase tracking-widest text-slate-400 transition-all peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-8 peer-focus:scale-90 peer-focus:text-primary-500">
                Project Details / Message
              </label>
            </div>

            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-3 rounded-full bg-slate-900 py-6 text-sm font-bold text-white transition-all hover:bg-primary-600 hover:shadow-2xl hover:shadow-primary-500/30 dark:bg-white dark:text-slate-900 dark:hover:bg-primary-50 active:scale-[0.98]"
            >
              {status === 'sent' ? (
                <>
                  <Check size={20} /> Message Received
                </>
              ) : (
                <>
                  <Send size={20} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /> 
                  Send Professional Message
                </>
              )}
            </button>
          </form>
        </motion.section>

        <aside className="space-y-12 lg:col-span-2">
          <div className="glass-card p-10">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">
              Contact Details
            </h2>
            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-50 text-slate-500 transition-colors group-hover:bg-primary-50 group-hover:text-primary-600 dark:bg-slate-800 dark:text-slate-400 dark:group-hover:bg-primary-900/20 dark:group-hover:text-primary-400">
                  <Mail size={22} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-1">Email</p>
                  <p className="text-base font-bold text-slate-700 dark:text-slate-200">{profile.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-50 text-slate-500 transition-colors group-hover:bg-violet-50 group-hover:text-violet-600 dark:bg-slate-800 dark:text-slate-400 dark:group-hover:bg-violet-900/20 dark:group-hover:text-violet-400">
                  <MapPin size={22} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-1">Location</p>
                  <p className="text-base font-bold text-slate-700 dark:text-slate-200">{profile.location}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-10 bg-gradient-to-br from-white/50 to-primary-50/20 dark:from-slate-900/50 dark:to-primary-900/10">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">
              Digital Presence
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {Object.entries(profile.links).map(([key, url]) => {
                if (!url) return null
                const Icon = socialIcons[key] || Terminal
                return (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl bg-white/80 p-5 text-sm font-bold capitalize text-slate-600 transition-all hover:bg-white hover:text-primary-600 dark:bg-slate-800/80 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-primary-400 shadow-sm hover:shadow-md"
                  >
                    <div className="flex items-center gap-4">
                       <Icon size={18} />
                       <span>{key}</span>
                    </div>
                    <Check size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                )
              })}
            </div>
          </div>
        </aside>
      </Reveal>
    </div>
  )
}



