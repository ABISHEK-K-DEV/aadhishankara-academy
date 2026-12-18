import { motion } from 'framer-motion'
import { BookOpen, Atom, Stethoscope, ArrowRight, Clock } from 'lucide-react'
import { COURSES } from '../data'
import SectionHeader from './SectionHeader'

const ICON_MAP = {
  BookOpen,
  Atom,
  Stethoscope,
}

export default function Courses({ onSelectCourse }) {
  const handleEnquire = (courseTitle) => {
    if (onSelectCourse) {
      onSelectCourse(courseTitle)
    }
    const el = document.getElementById('contact')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="courses" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Programs"
          title="Focused Courses for Board & Entrance Excellence"
          subtitle="Structured classroom batches in Meena Estate, Coimbatore designed to build rock-solid fundamentals without overwhelming students."
        />

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8" style={{ perspective: '1000px' }}>
          {COURSES.map((course, idx) => {
            const Icon = ICON_MAP[course.iconName] || BookOpen
            return (
              <motion.article
                key={course.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
                className="group relative flex flex-col justify-between rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-soft hover:shadow-card hover:border-saffron/50 transition-colors duration-300"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-navy text-saffron flex items-center justify-center shadow-sm group-hover:bg-saffron group-hover:text-navy transition-colors duration-300">
                      <Icon className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-saffron-50 text-saffron-600 text-xs font-semibold border border-saffron/25">
                      {course.highlight}
                    </span>
                  </div>

                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {course.badge}
                  </p>
                  <h3 className="mt-1 font-heading text-xl sm:text-2xl font-bold text-navy">
                    {course.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {course.description}
                  </p>

                  {/* Subjects */}
                  <div className="mt-5 pt-5 border-t border-slate-100">
                    <p className="text-xs font-semibold uppercase tracking-wider text-navy/70 mb-2.5">
                      Subjects Covered
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {course.subjects.map((subject) => (
                        <span
                          key={subject}
                          className="px-2.5 py-1 rounded-lg bg-navy-50/80 text-navy text-xs font-medium"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Batch Types */}
                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-navy/70 mb-2 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-saffron-600" aria-hidden="true" />
                      Batch Options
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {course.batchTypes.map((batch) => (
                        <span
                          key={batch}
                          className="px-2.5 py-1 rounded-lg border border-slate-200 text-slate-700 text-xs font-medium"
                        >
                          {batch}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Enquire Button */}
                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => handleEnquire(course.title)}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-xl bg-navy hover:bg-navy-700 text-white font-heading font-semibold text-sm sm:text-base transition-colors"
                  >
                    Enquire for {course.title.split(' ')[0]}
                    <ArrowRight className="w-4 h-4 text-saffron" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
