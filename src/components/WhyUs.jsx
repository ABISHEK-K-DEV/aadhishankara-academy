import { motion } from 'framer-motion'
import {
  Users,
  Award,
  ClipboardCheck,
  MessageCircleQuestion,
  FileText,
  BarChart3,
} from 'lucide-react'
import { WHY_CHOOSE_US } from '../data'
import SectionHeader from './SectionHeader'

const ICON_MAP = {
  Users,
  Award,
  ClipboardCheck,
  MessageCircleQuestion,
  FileText,
  BarChart3,
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: 'easeOut' },
  },
}

export default function WhyUs() {
  return (
    <section id="why-us" className="py-16 sm:py-20 lg:py-24 bg-navy-50/45">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Why Parents Trust Us"
          title="Built for Personal Attention, Not Crowded Hallways"
          subtitle="Every system at Aadhishankara Academy is designed so parents stay informed and students stay confident from day one."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7"
        >
          {WHY_CHOOSE_US.map((feature) => {
            const Icon = ICON_MAP[feature.iconName] || Award
            return (
              <motion.div
                key={feature.id}
                variants={itemVariants}
                className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-7 shadow-soft hover:shadow-card transition-shadow duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-saffron-50 border border-saffron/25 text-saffron-600 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-navy">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
