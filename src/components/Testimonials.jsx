import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { TESTIMONIALS } from '../data'
import SectionHeader from './SectionHeader'

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setDirection(1)
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [isPaused])

  const goTo = (index) => {
    setDirection(index > activeIndex ? 1 : -1)
    setActiveIndex(index)
  }

  const handlePrev = () => {
    setDirection(-1)
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  const handleNext = () => {
    setDirection(1)
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length)
  }

  const current = TESTIMONIALS[activeIndex]

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-navy text-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 w-96 h-96 rounded-full bg-saffron/10 blur-3xl pointer-events-none"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Parent & Student Stories"
          title="Trusted by Families Across Coimbatore"
          subtitle="Hear directly from parents and toppers about their learning experience at Aadhishankara Academy."
          dark
        />

        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative rounded-3xl bg-white/[0.07] border border-white/15 p-6 sm:p-10 md:p-12 backdrop-blur-sm"
        >
          <Quote
            className="w-10 h-10 text-saffron/40 mb-4"
            aria-hidden="true"
          />

          <div className="min-h-[180px] sm:min-h-[150px] flex items-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -28 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="w-full"
              >
                {/* Star Rating */}
                <div
                  className="flex items-center gap-1 mb-4"
                  aria-label={`${current.rating} out of 5 stars`}
                >
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-saffron text-saffron"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="text-base sm:text-xl text-slate-100 leading-relaxed font-normal">
                  “{current.quote}”
                </blockquote>

                <div className="mt-6">
                  <p className="font-heading font-bold text-base sm:text-lg text-white">
                    {current.author}
                  </p>
                  <p className="text-xs sm:text-sm text-saffron-400 mt-0.5">
                    {current.role}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial slides">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Show testimonial ${idx + 1}`}
                  onClick={() => goTo(idx)}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center -mx-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded-full"
                >
                  <span
                    className={`block h-2.5 rounded-full transition-all duration-300 ${
                      idx === activeIndex ? 'w-7 bg-saffron' : 'w-2.5 bg-white/30 hover:bg-white/50'
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-xl bg-saffron hover:bg-saffron-600 flex items-center justify-center text-navy transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
