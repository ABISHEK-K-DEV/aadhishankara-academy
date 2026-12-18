import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { FACULTY } from '../data'
import SectionHeader from './SectionHeader'
import AvatarPlaceholder from './AvatarPlaceholder'

export default function Faculty() {
  return (
    <section id="faculty" className="py-16 sm:py-20 lg:py-24 bg-navy-50/45">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Meet Your Mentors"
          title="Experienced Full-Time Faculty Who Teach With Care"
          subtitle="Our senior subject heads stay accessible before and after class—ensuring every student masters concepts at their own pace."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FACULTY.map((member, idx) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-3xl bg-white border border-slate-200/90 p-6 shadow-soft hover:shadow-card transition-shadow flex flex-col items-center text-center"
            >
              <AvatarPlaceholder
                photo={member.photo}
                initials={member.initials}
                name={member.name}
                variant="navy"
                sizeClass="w-24 h-24"
              />

              <h3 className="mt-4 font-heading text-lg font-bold text-navy">
                {member.name}
              </h3>
              <p className="mt-1 text-sm font-semibold text-saffron-600">
                {member.subject}
              </p>
              <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                {member.credential}
              </p>

              <div className="mt-4 pt-4 border-t border-slate-100 w-full flex items-center justify-center gap-1.5 text-xs font-semibold text-navy">
                <Briefcase className="w-3.5 h-3.5 text-saffron-600" aria-hidden="true" />
                {member.experience}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
