import { AnimatePresence, motion } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import BackToTop from './components/BackToTop'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import { usePortfolio } from './context/PortfolioContext'
import About from './pages/About'
import Contact from './pages/Contact'
import HireMe from './pages/HireMe'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Resume from './pages/Resume'

const pageVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
}

function Page({ children }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

function PremiumLoader() {
  return (
    <div className="flex min-h-[68vh] items-center justify-center px-4 py-10">
      <div className="glass-card relative w-full max-w-md overflow-hidden rounded-3xl p-8 text-center">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-primary-500/10 via-cyan-400/5 to-primary-400/10" />

        <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center">
          <motion.div
            className="absolute h-20 w-20 rounded-full border-2 border-primary-300/60 dark:border-primary-400/40"
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="absolute h-14 w-14 rounded-full border-2 border-dashed border-cyan-400/70 dark:border-cyan-300/70"
            animate={{ rotate: -360 }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
          />
          <span className="name-stylish text-xl font-bold text-slate-900 dark:text-white">SS</span>
        </div>

        <h2 className="name-stylish text-2xl font-bold text-slate-900 dark:text-white">Preparing Portfolio</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Curating projects, skills, and highlights for a smooth experience.
        </p>

        <div className="mt-6 flex justify-center gap-2">
          {[0, 1, 2].map((idx) => (
            <motion.span
              key={idx}
              className="h-2.5 w-2.5 rounded-full bg-primary-500"
              animate={{ y: [0, -6, 0], opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 0.9, repeat: Infinity, delay: idx * 0.14 }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const location = useLocation()
  const { loading, error } = usePortfolio()

  return (
    <div className="min-h-dvh text-slate-900 transition-colors duration-300 dark:text-slate-100">
      <Navbar />
      <ScrollToTop />

      <main className="mx-auto max-w-7xl px-4 pt-24 sm:px-6">
        {loading ? (
          <PremiumLoader />
        ) : error ? (
          <div className="glass-card p-6 text-muted">
            Failed to load portfolio data. Please check `public/portfolio.json`.
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={
                  <Page>
                    <Home />
                  </Page>
                }
              />
              <Route
                path="/about"
                element={
                  <Page>
                    <About />
                  </Page>
                }
              />
              <Route
                path="/projects"
                element={
                  <Page>
                    <Projects />
                  </Page>
                }
              />
              <Route
                path="/resume"
                element={
                  <Page>
                    <Resume />
                  </Page>
                }
              />
              <Route
                path="/hire-me"
                element={
                  <Page>
                    <HireMe />
                  </Page>
                }
              />
              <Route
                path="/contact"
                element={
                  <Page>
                    <Contact />
                  </Page>
                }
              />
              <Route
                path="*"
                element={
                  <Page>
                    <Home />
                  </Page>
                }
              />
            </Routes>
          </AnimatePresence>
        )}
      </main>

      <Footer />
      <BackToTop />
    </div>
  )
}
