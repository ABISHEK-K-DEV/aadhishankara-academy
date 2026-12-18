import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MapPin, PhoneCall, Clock, Send, CheckCircle2 } from 'lucide-react'
import { ACADEMY_INFO, COURSES } from '../data'
import SectionHeader from './SectionHeader'

const CLASS_OPTIONS = [
  'Class 9',
  'Class 10',
  'Class 11',
  'Class 12',
  'Class 12 Passed / Dropper',
]

export default function Contact({ selectedCourse }) {
  const [studentName, setStudentName] = useState('')
  const [parentPhone, setParentPhone] = useState('')
  const [studentClass, setStudentClass] = useState('Class 11')
  const [course, setCourse] = useState(COURSES[0].title)
  const [error, setError] = useState('')
  const [submittedUrl, setSubmittedUrl] = useState('')

  useEffect(() => {
    if (selectedCourse) {
      setCourse(selectedCourse)
    }
  }, [selectedCourse])

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmedName = studentName.trim()
    const cleanedPhone = parentPhone.replace(/\s+/g, '').trim()

    if (!trimmedName) {
      setError('Please enter the student’s name.')
      return
    }
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit parent phone number.')
      return
    }

    setError('')
    const message = [
      `Hello ${ACADEMY_INFO.name}, I would like to book a Free Demo Class.`,
      `• Student Name: ${trimmedName}`,
      `• Parent Phone: ${cleanedPhone}`,
      `• Class: ${studentClass}`,
      `• Course Interested: ${course}`,
    ].join('\n')

    const url = `${ACADEMY_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`
    setSubmittedUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-navy-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Book a Free Demo Class"
          title="Visit Meena Estate or Message Us on WhatsApp"
          subtitle="Fill in your child’s details below to send an instant WhatsApp enquiry and schedule a free demo session."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: WhatsApp Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-card"
          >
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-navy">
              Quick Demo &amp; Admission Enquiry
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Takes less than 30 seconds. Opens WhatsApp with your details pre-filled.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="student-name"
                  className="block text-sm font-semibold text-navy mb-1.5"
                >
                  Student Name
                </label>
                <input
                  id="student-name"
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="e.g., Arjun Karthik"
                  className="w-full px-4 py-3 min-h-[48px] rounded-xl border border-slate-300 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-saffron focus:border-saffron transition-shadow text-base"
                />
              </div>

              <div>
                <label
                  htmlFor="parent-phone"
                  className="block text-sm font-semibold text-navy mb-1.5"
                >
                  Parent Phone Number
                </label>
                <input
                  id="parent-phone"
                  type="tel"
                  required
                  inputMode="tel"
                  value={parentPhone}
                  onChange={(e) => setParentPhone(e.target.value)}
                  placeholder="e.g., 98422 12345"
                  className="w-full px-4 py-3 min-h-[48px] rounded-xl border border-slate-300 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-saffron focus:border-saffron transition-shadow text-base"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="student-class"
                    className="block text-sm font-semibold text-navy mb-1.5"
                  >
                    Current Class
                  </label>
                  <select
                    id="student-class"
                    value={studentClass}
                    onChange={(e) => setStudentClass(e.target.value)}
                    className="w-full px-4 py-3 min-h-[48px] rounded-xl border border-slate-300 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-saffron focus:border-saffron text-base"
                  >
                    {CLASS_OPTIONS.map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="course-interest"
                    className="block text-sm font-semibold text-navy mb-1.5"
                  >
                    Course Interested
                  </label>
                  <select
                    id="course-interest"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full px-4 py-3 min-h-[48px] rounded-xl border border-slate-300 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-saffron focus:border-saffron text-base"
                  >
                    {COURSES.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[52px] rounded-xl bg-saffron hover:bg-saffron-600 text-navy font-heading font-bold text-base shadow-glow transition-all duration-200 hover:-translate-y-0.5"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                Send Enquiry on WhatsApp
              </button>

              {submittedUrl && (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-sm text-emerald-900 flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">WhatsApp message ready!</p>
                    <p className="text-xs mt-0.5">
                      If WhatsApp didn’t open automatically,{' '}
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-semibold text-emerald-800"
                      >
                        tap here to open WhatsApp
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}
            </form>
          </motion.div>

          {/* Right: Campus Details & Google Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-6 flex flex-col gap-5"
          >
            <div className="rounded-3xl bg-navy text-white p-6 sm:p-8 shadow-card space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/10 text-saffron flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-base sm:text-lg">
                    Campus Address
                  </h3>
                  <p className="mt-1 text-sm text-slate-200 leading-relaxed">
                    {ACADEMY_INFO.locationShort}
                    <br />
                    <span className="text-slate-300">{ACADEMY_INFO.address}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/10 text-saffron flex items-center justify-center shrink-0">
                  <PhoneCall className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-base sm:text-lg">
                    Admissions Helpline
                  </h3>
                  <a
                    href={ACADEMY_INFO.phoneHref}
                    className="mt-1 inline-flex items-center min-h-[44px] text-base sm:text-lg font-heading font-bold text-saffron hover:text-saffron-400 transition-colors"
                  >
                    {ACADEMY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/10 text-saffron flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-base sm:text-lg">
                    Centre Timings
                  </h3>
                  <p className="mt-1 text-sm text-slate-200">{ACADEMY_INFO.timings}</p>
                </div>
              </div>
            </div>

            {/* Embedded Google Map of Meena Estate, Coimbatore */}
            <div className="flex-1 min-h-[260px] rounded-3xl overflow-hidden border border-slate-200 shadow-soft bg-slate-100">
              <iframe
                title="Aadhishankara Academy - Meena Estate, Coimbatore Map"
                src={ACADEMY_INFO.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[260px] border-0"
                allowFullScreen
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
