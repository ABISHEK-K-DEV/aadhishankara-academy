import { Trophy } from 'lucide-react'
import { TOPPERS } from '../data'
import SectionHeader from './SectionHeader'
import AvatarPlaceholder from './AvatarPlaceholder'

export default function Results() {
  // Duplicate array for seamless infinite marquee scroll
  const scrollingToppers = [...TOPPERS, ...TOPPERS]

  return (
    <section id="results" className="py-16 sm:py-20 lg:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Results & Toppers"
          title="Consistent Ranks Across JEE, NEET & CBSE Boards"
          subtitle="Real outcomes from disciplined daily practice, weekly testing, and calm mentorship. Hover or tap any card to pause."
        />
      </div>

      {/* Auto-scrolling Carousel */}
      <div className="marquee-wrapper relative w-full overflow-hidden py-3">
        {/* Soft edge fade masks on desktop */}
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-16 lg:w-28 bg-gradient-to-r from-white to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-16 lg:w-28 bg-gradient-to-l from-white to-transparent z-10"
        />

        <div className="animate-marquee gap-5 px-4">
          {scrollingToppers.map((student, index) => (
            <article
              key={`${student.id}-${index}`}
              className="w-[270px] sm:w-[300px] shrink-0 rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 shadow-soft hover:border-saffron/60 transition-colors"
            >
              <div className="flex items-center gap-4">
                <AvatarPlaceholder
                  photo={student.photo}
                  initials={student.initials}
                  name={student.name}
                  variant="saffron"
                  sizeClass="w-16 h-16"
                />
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-navy text-saffron text-[11px] font-semibold">
                    <Trophy className="w-3 h-3" aria-hidden="true" />
                    {student.exam} • {student.year}
                  </span>
                  <h3 className="mt-1.5 font-heading font-bold text-base sm:text-lg text-navy truncate">
                    {student.name}
                  </h3>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100 flex items-baseline justify-between gap-2">
                <span className="font-heading font-extrabold text-xl text-saffron-600">
                  {student.score}
                </span>
                <span className="text-xs font-medium text-slate-600 text-right">
                  {student.detail}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
