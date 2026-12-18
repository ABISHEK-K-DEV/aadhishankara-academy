import {
  GraduationCap,
  PhoneCall,
  MapPin,
  Instagram,
  Facebook,
  Youtube,
  MessageCircle,
} from 'lucide-react'
import { ACADEMY_INFO, NAV_LINKS } from '../data'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-navy-950 text-slate-300 pt-14 pb-24 md:pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#home" className="inline-flex items-center gap-2.5 min-h-[44px]">
              <span className="w-10 h-10 rounded-xl bg-saffron text-navy flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="font-heading font-bold text-lg text-white">
                {ACADEMY_INFO.name}
              </span>
            </a>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed">
              {ACADEMY_INFO.tagline} Empowering Coimbatore students for CBSE Boards, JEE, and
              NEET with small-batch mentorship.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm uppercase tracking-wider mb-3">
              Quick Links
            </h4>
            <ul className="space-y-1.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center min-h-[44px] min-w-[44px] text-sm text-slate-300 hover:text-saffron transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm uppercase tracking-wider mb-3">
              Contact Us
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-saffron shrink-0 mt-0.5" aria-hidden="true" />
                <span>{ACADEMY_INFO.locationShort}, Tamil Nadu</span>
              </li>
              <li>
                <a
                  href={ACADEMY_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 text-white font-semibold hover:text-saffron transition-colors min-h-[44px]"
                >
                  <PhoneCall className="w-4 h-4 text-saffron shrink-0" aria-hidden="true" />
                  {ACADEMY_INFO.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm uppercase tracking-wider mb-3">
              Connect With Us
            </h4>
            <div className="flex items-center gap-3">
              <a
                href={ACADEMY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Aadhishankara Academy"
                className="w-11 h-11 rounded-xl bg-white/10 hover:bg-saffron hover:text-navy flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="#contact"
                aria-label="Instagram"
                className="w-11 h-11 rounded-xl bg-white/10 hover:bg-saffron hover:text-navy flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#contact"
                aria-label="Facebook"
                className="w-11 h-11 rounded-xl bg-white/10 hover:bg-saffron hover:text-navy flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#contact"
                aria-label="YouTube"
                className="w-11 h-11 rounded-xl bg-white/10 hover:bg-saffron hover:text-navy flex items-center justify-center transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {currentYear} {ACADEMY_INFO.name}. All rights reserved.
          </p>
          <p>CBSE • JEE Main &amp; Advanced • NEET Coaching — Meena Estate, Coimbatore</p>
        </div>
      </div>
    </footer>
  )
}
