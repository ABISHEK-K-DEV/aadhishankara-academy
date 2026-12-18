import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, GraduationCap, CalendarCheck } from 'lucide-react'
import { ACADEMY_INFO, NAV_LINKS } from '../data'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = () => {
    setMobileOpen(false)
  }

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-soft border-b border-navy/10'
          : 'bg-white/80 backdrop-blur-sm border-b border-slate-100'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-4"
      >
        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-2.5 min-h-[44px] py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded-lg"
        >
          <span className="w-10 h-10 rounded-xl bg-navy text-saffron flex items-center justify-center shadow-sm shrink-0">
            <GraduationCap className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-base sm:text-lg text-navy leading-tight">
              {ACADEMY_INFO.name}
            </span>
            <span className="text-[11px] font-medium text-slate-500 hidden sm:block">
              {ACADEMY_INFO.locationShort}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-3.5 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:text-navy hover:bg-navy-50/70 transition-colors inline-flex items-center min-h-[44px]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Primary CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-saffron hover:bg-saffron-600 text-navy font-heading font-semibold text-sm shadow-glow transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            <CalendarCheck className="w-4 h-4" aria-hidden="true" />
            Book Free Demo Class
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 text-navy hover:bg-navy-50 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-white border-b border-slate-200 shadow-card"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex items-center px-4 py-3 min-h-[44px] rounded-xl text-base font-medium text-slate-700 hover:text-navy hover:bg-navy-50 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 pb-1">
                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-xl bg-saffron hover:bg-saffron-600 text-navy font-heading font-semibold text-base shadow-glow transition-colors"
                >
                  <CalendarCheck className="w-5 h-5" aria-hidden="true" />
                  Book Free Demo Class
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
