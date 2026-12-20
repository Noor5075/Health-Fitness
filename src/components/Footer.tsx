import { Link } from 'react-router-dom';
import {
  Activity,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
  Share2,
} from 'lucide-react';
import { CLUB_CONTACT } from '@/src/data/clubData';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Classes & Schedule', to: '/classes' },
  { label: 'Membership Plans', to: '/memberships' },
  { label: 'Smart Services (MCP)', to: '/services' },
  { label: 'AI Assistant', to: '/assistant' },
  { label: 'Contact Us', to: '/contact' },
];

export function Footer() {
  return (
    <footer className="bg-navy-900 text-slate-200 border-t border-navy-700/80">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-md"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-navy-950">
                <Activity className="h-4.5 w-4.5" strokeWidth={2.4} aria-hidden="true" />
              </span>
              <span className="font-display text-xl font-bold tracking-tight">FitLife</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              {CLUB_CONTACT.name} — modern strength training, group studios, a heated lap pool, and
              thermal recovery in the heart of Riyadh.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href={CLUB_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message FitLife on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-navy-700 bg-navy-800/80 text-slate-300 transition-colors hover:border-emerald-500/60 hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
              </a>
              <Link
                to="/contact"
                aria-label="FitLife on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-navy-700 bg-navy-800/80 text-slate-300 transition-colors hover:border-emerald-500/60 hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <Instagram className="h-4.5 w-4.5" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                aria-label="FitLife on YouTube"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-navy-700 bg-navy-800/80 text-slate-300 transition-colors hover:border-emerald-500/60 hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <Youtube className="h-4.5 w-4.5" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                aria-label="Share FitLife"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-navy-700 bg-navy-800/80 text-slate-300 transition-colors hover:border-emerald-500/60 hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <Share2 className="h-4.5 w-4.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-sm font-semibold text-white">Explore</h2>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-300 transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-xs"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-semibold text-white">Contact</h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>{CLUB_CONTACT.address}</span>
              </li>
              <li>
                <a
                  href={CLUB_CONTACT.phoneHref}
                  className="flex items-center gap-2.5 transition-colors hover:text-emerald-400 tabular-nums"
                >
                  <Phone className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>{CLUB_CONTACT.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={CLUB_CONTACT.emailHref}
                  className="flex items-center gap-2.5 transition-colors hover:text-emerald-400 break-all"
                >
                  <Mail className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>{CLUB_CONTACT.email}</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-semibold text-white">Opening Hours</h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {CLUB_CONTACT.hours.map((entry) => (
                <li key={entry.days} className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-white">{entry.days}</p>
                    <p className="text-slate-300 tabular-nums">{entry.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-navy-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {CLUB_CONTACT.name}. All rights reserved.</p>
          <p>Al Olaya District, Riyadh, Kingdom of Saudi Arabia</p>
        </div>
      </div>
    </footer>
  );
}
