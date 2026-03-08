import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const PortfolioContext = createContext(null)

const emptyData = {
  profile: {
    name: '',
    title: '',
    intro: '',
    location: '',
    email: '',
    links: { github: '', linkedin: '', geeksforgeeks: '' },
    resumeUrl: '/resume.pdf',
    photoUrl: '',
  },
  about: {
    introduction: '',
    education: [],
    experience: [],
    certifications: [],
    hobbies: [],
  },
  skills: {},
  projects: [],
}

export function PortfolioProvider({ children }) {
  const [data, setData] = useState(emptyData)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        setLoading(true)
        setError(null)

        const res = await fetch('/portfolio.json', { cache: 'no-store' })
        if (!res.ok) throw new Error(`Failed to load portfolio.json (${res.status})`)

        const json = await res.json()
        if (!cancelled) setData(json)
      } catch (e) {
        if (!cancelled) setError(e)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  const value = useMemo(() => ({ data, loading, error }), [data, loading, error])

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext)
  if (!ctx) {
    throw new Error('usePortfolio must be used within a PortfolioProvider')
  }
  return ctx
}
