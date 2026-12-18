import { MessageCircle, PhoneCall } from 'lucide-react'
import { ACADEMY_INFO } from '../data'

export default function FloatingActions() {
  const whatsappHref = `${ACADEMY_INFO.whatsappUrl}?text=${encodeURIComponent(
    ACADEMY_INFO.whatsappDefaultMessage
  )}`

  return (
    <>
      {/* Floating Call button on mobile only */}
      <a
        href={ACADEMY_INFO.phoneHref}
        aria-label={`Call ${ACADEMY_INFO.name}`}
        className="md:hidden fixed bottom-5 left-4 z-40 inline-flex items-center gap-2 px-4 py-3 min-h-[48px] rounded-full bg-navy text-white font-heading font-semibold text-sm shadow-card border border-white/15 active:scale-95 transition-transform"
      >
        <PhoneCall className="w-4 h-4 text-saffron" aria-hidden="true" />
        Call Now
      </a>

      {/* Floating WhatsApp button (bottom right) with subtle pulse */}
      <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-emerald-500/40 animate-ping motion-reduce:animate-none"
        />
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Aadhishankara Academy"
          className="relative inline-flex items-center gap-2 px-4 sm:px-5 py-3 min-h-[48px] rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-heading font-semibold text-sm shadow-card transition-colors"
        >
          <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp Us</span>
        </a>
      </div>
    </>
  )
}
