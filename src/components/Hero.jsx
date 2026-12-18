import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import {
  Atom,
  FlaskConical,
  Sigma,
  Pi,
  PhoneCall,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Sparkles,
} from 'lucide-react'
import { ACADEMY_INFO, HERO_CONTENT } from '../data'

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Staggered text reveal on load
        gsap.from('.hero-reveal', {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        })

        // Gentle continuous floating motion for science & math icons
        gsap.utils.toArray('.hero-float-icon').forEach((el, index) => {
          gsap.to(el, {
            y: index % 2 === 0 ? -12 : 12,
            rotation: index % 2 === 0 ? 6 : -6,
            duration: 3.2 + index * 0.45,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          })
        })
      })
    }, heroRef)

    return () => {
      ctx.revert()
      mm.revert()
    }
  }, [])

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative overflow-hidden bg-gradient-to-b from-navy-50/60 via-white to-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Subtle background decorative glow */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-saffron/10 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 -left-24 w-80 h-80 rounded-full bg-navy/5 blur-3xl pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Main Value Proposition & CTAs */}
          <div className="lg:col-span-7 text-left">
            <div className="hero-reveal inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy/5 border border-navy/10 text-navy text-xs sm:text-sm font-semibold mb-5">
              <MapPin className="w-3.5 h-3.5 text-saffron-600 shrink-0" aria-hidden="true" />
              <span>{HERO_CONTENT.badge}</span>
            </div>

            <h1 className="hero-reveal font-heading text-3xl sm:text-4xl lg:text-[3.1rem] font-extrabold text-navy tracking-tight leading-[1.16] sm:leading-[1.16] lg:leading-[1.16]">
              Your Path to{' '}
              <span className="text-saffron-600 relative inline-block">
                JEE, NEET &amp; CBSE
                <span
                  aria-hidden="true"
                  className="absolute left-0 -bottom-1 w-full h-1.5 bg-saffron/30 rounded-full"
                />
              </span>{' '}
              Success Starts Here
            </h1>

            <p className="hero-reveal mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {HERO_CONTENT.subline}
            </p>

            {/* Primary & Secondary CTAs (48px+ tap targets) */}
            <div className="hero-reveal mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-saffron hover:bg-saffron-600 text-navy font-heading font-semibold text-base shadow-glow transition-all duration-200 hover:-translate-y-0.5"
              >
                {HERO_CONTENT.primaryCta}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={ACADEMY_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-white hover:bg-navy-50 text-navy border-2 border-navy/15 font-heading font-semibold text-base transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-saffron-600" aria-hidden="true" />
                {HERO_CONTENT.secondaryCta}: {ACADEMY_INFO.phoneDisplay}
              </a>
            </div>

            {/* Trust Highlights */}
            <ul className="hero-reveal mt-7 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-4 pt-6 border-t border-slate-200/80">
              {HERO_CONTENT.trustHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm font-medium text-slate-700"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-saffron-600 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Visual Showcase + Floating Science/Math Icons */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Floating Science & Math Icons */}
              <div
                aria-hidden="true"
                className="hero-float-icon absolute -top-5 -left-3 sm:-left-6 z-20 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white shadow-card border border-navy/10 flex items-center justify-center text-navy"
              >
                <Atom className="w-6 h-6 sm:w-7 sm:h-7 text-saffron-600" />
              </div>

              <div
                aria-hidden="true"
                className="hero-float-icon absolute -top-4 right-4 sm:right-6 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-navy text-saffron shadow-card flex items-center justify-center"
              >
                <FlaskConical className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>

              <div
                aria-hidden="true"
                className="hero-float-icon absolute -bottom-5 left-6 z-20 w-12 h-12 rounded-2xl bg-saffron text-navy shadow-card flex items-center justify-center font-heading font-bold"
              >
                <Sigma className="w-6 h-6" />
              </div>

              <div
                aria-hidden="true"
                className="hero-float-icon hidden sm:flex absolute bottom-10 -right-5 z-20 w-12 h-12 rounded-2xl bg-white shadow-card border border-navy/10 items-center justify-center text-navy"
              >
                <Pi className="w-6 h-6 text-navy" />
              </div>

              {/* Main Academic Card */}
              <div className="hero-reveal relative rounded-3xl bg-navy text-white p-6 sm:p-8 shadow-card overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-saffron/15 blur-2xl"
                />
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-saffron-400 text-xs font-semibold mb-4">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    Coimbatore’s Focused Mentor Campus
                  </div>

                  <h2 className="font-heading text-xl sm:text-2xl font-bold leading-snug">
                    Concept-First Coaching That Parents Can Track Every Week
                  </h2>

                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                    Every student gets an individual study roadmap, weekly test analytics, and
                    direct access to senior Physics, Chemistry, Maths &amp; Biology faculty.
                  </p>

                  {/* Mini Formula / Academic Snapshot Strip */}
                  <div className="mt-6 grid grid-cols-3 gap-2.5">
                    <div className="rounded-2xl bg-white/10 border border-white/10 p-3 text-center">
                      <p className="font-heading font-bold text-lg sm:text-xl text-saffron">
                        25
                      </p>
                      <p className="text-[11px] text-slate-200 mt-0.5">Max Batch Size</p>
                    </div>
                    <div className="rounded-2xl bg-white/10 border border-white/10 p-3 text-center">
                      <p className="font-heading font-bold text-lg sm:text-xl text-saffron">
                        1:1
                      </p>
                      <p className="text-[11px] text-slate-200 mt-0.5">Doubt Clinics</p>
                    </div>
                    <div className="rounded-2xl bg-white/10 border border-white/10 p-3 text-center">
                      <p className="font-heading font-bold text-lg sm:text-xl text-saffron">
                        100%
                      </p>
                      <p className="text-[11px] text-slate-200 mt-0.5">NCERT + Adv.</p>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/15 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-300">Next Free Demo Batch</p>
                      <p className="font-heading font-semibold text-sm text-white">
                        This Saturday • Meena Estate
                      </p>
                    </div>
                    <a
                      href="#contact"
                      className="shrink-0 inline-flex items-center justify-center px-4 py-2.5 min-h-[44px] rounded-xl bg-saffron hover:bg-saffron-600 text-navy font-heading font-semibold text-xs sm:text-sm transition-colors"
                    >
                      Reserve Seat
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
