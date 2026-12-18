import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { STATS } from '../data'

gsap.registerPlugin(ScrollTrigger)

export default function Stats() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const counters = gsap.utils.toArray('.stat-counter')
        counters.forEach((el) => {
          const target = Number(el.dataset.target || 0)
          const suffix = el.dataset.suffix || ''
          const obj = { val: 0 }

          gsap.to(obj, {
            val: target,
            duration: 1.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${Math.round(obj.val).toLocaleString('en-IN')}${suffix}`
            },
          })
        })
      })
    }, sectionRef)

    return () => {
      ctx.revert()
      mm.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-label="Academy Track Record"
      className="bg-navy text-white py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {STATS.map((stat) => (
            <div
              key={stat.id}
              className="rounded-2xl bg-white/[0.06] border border-white/10 p-5 sm:p-6 text-center"
            >
              <div
                className="stat-counter font-heading text-3xl sm:text-4xl font-extrabold text-saffron tracking-tight"
                data-target={stat.value}
                data-suffix={stat.suffix}
              >
                {stat.value.toLocaleString('en-IN')}
                {stat.suffix}
              </div>
              <div className="mt-1.5 font-heading font-semibold text-sm sm:text-base text-white">
                {stat.label}
              </div>
              <p className="mt-1 text-xs text-slate-300 leading-snug">{stat.sublabel}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
