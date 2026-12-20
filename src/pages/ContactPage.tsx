import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import { Textarea } from '@/src/components/ui/textarea';
import { PageTransition } from '@/src/components/PageTransition';
import { usePageMeta } from '@/src/hooks/usePageMeta';
import { CLUB_CONTACT } from '@/src/data/clubData';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

export function ContactPage() {
  usePageMeta({
    title: 'Contact & Location | FitLife Health & Wellness Club Riyadh',
    description:
      'Visit FitLife on King Fahd Road, Al Olaya District, Riyadh. Call or WhatsApp +966-55-765-4321, email info@fitlifeclub.example, or send us a message.',
  });

  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (next: FormValues): FormErrors => {
    const errs: FormErrors = {};
    if (next.name.trim().length < 2) {
      errs.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (next.phone.trim().length > 0 && !/^[+\d\s()-]{7,20}$/.test(next.phone.trim())) {
      errs.phone = 'Please enter a valid phone number (e.g. +966-55-765-4321).';
    }
    if (next.message.trim().length < 10) {
      errs.message = 'Please write at least 10 characters so our team can help.';
    }
    return errs;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <PageTransition>
      {/* Header */}
      <section className="bg-navy-900 text-white py-14 lg:py-18 border-b border-navy-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-emerald-400">Al Olaya District · Riyadh</p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Contact Us
            </h1>
            <p className="text-base leading-relaxed text-slate-300">
              Questions about memberships, corporate wellness, or our women’s wing? Reach the front
              desk below or get an instant reply from our AI assistant.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Contact Form */}
            <Card className="lg:col-span-7">
              <CardHeader className="p-6 sm:p-8 pb-4">
                <CardTitle className="text-2xl">Send a Message</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Our membership advisors reply during club hours, Saturday through Friday.
                </p>
              </CardHeader>
              <CardContent className="p-6 sm:p-8 pt-2">
                {submitted ? (
                  <div
                    role="status"
                    className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8 text-center space-y-4 dark:border-emerald-900 dark:bg-emerald-950/40"
                  >
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white dark:bg-emerald-500 dark:text-navy-950">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div className="space-y-1.5">
                      <h2 className="font-display text-xl font-semibold text-foreground">
                        Message received
                      </h2>
                      <p className="mx-auto max-w-md text-sm text-muted-foreground">
                        Thank you, {values.name.trim()}. Our Riyadh front desk has recorded your
                        inquiry and will reply to {values.email.trim()} shortly.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <Button type="button" variant="outline" onClick={handleReset}>
                        Send another message
                      </Button>
                      <Button asChild>
                        <Link to="/assistant">Chat with AI Assistant</Link>
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="contact-name">Full Name</Label>
                        <Input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="e.g. Abdullah Al-Rashid"
                          value={values.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        />
                        {errors.name && (
                          <p id="contact-name-error" className="text-xs text-destructive">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="contact-email">Email Address</Label>
                        <Input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={values.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        />
                        {errors.email && (
                          <p id="contact-email-error" className="text-xs text-destructive">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="contact-phone">Phone / WhatsApp</Label>
                      <Input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+966-55-000-0000"
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                      />
                      {errors.phone && (
                        <p id="contact-phone-error" className="text-xs text-destructive">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="contact-message">Message</Label>
                      <Textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        placeholder="Tell us about your goals, preferred tour time, or membership question..."
                        value={values.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      />
                      {errors.message && (
                        <p id="contact-message-error" className="text-xs text-destructive">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <Button type="submit" size="lg" className="w-full sm:w-auto">
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send Message
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>

            {/* Details & Map Placeholder */}
            <div className="lg:col-span-5 space-y-6">
              <Card>
                <CardContent className="p-6 space-y-5">
                  <h2 className="font-display text-lg font-semibold text-foreground">
                    Club Details
                  </h2>
                  <ul className="space-y-4 text-sm">
                    <li className="flex items-start gap-3">
                      <MapPin
                        className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-medium text-foreground">Address</p>
                        <p className="text-muted-foreground">{CLUB_CONTACT.address}</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Phone
                        className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-medium text-foreground">Phone &amp; WhatsApp</p>
                        <a
                          href={CLUB_CONTACT.phoneHref}
                          className="text-muted-foreground hover:text-emerald-600 dark:hover:text-emerald-400 tabular-nums"
                        >
                          {CLUB_CONTACT.phone}
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Mail
                        className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-medium text-foreground">Email</p>
                        <a
                          href={CLUB_CONTACT.emailHref}
                          className="text-muted-foreground hover:text-emerald-600 dark:hover:text-emerald-400 break-all"
                        >
                          {CLUB_CONTACT.email}
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Clock
                        className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <p className="font-medium text-foreground">Opening Hours</p>
                        {CLUB_CONTACT.hours.map((entry) => (
                          <p key={entry.days} className="text-muted-foreground tabular-nums">
                            <span className="text-foreground/90">{entry.days}:</span> {entry.time}
                          </p>
                        ))}
                      </div>
                    </li>
                  </ul>

                  <div className="pt-2">
                    <Button asChild variant="outline" className="w-full">
                      <a
                        href={CLUB_CONTACT.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        Message on WhatsApp
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Architectural Map Placeholder */}
              <Card className="overflow-hidden">
                <div
                  role="img"
                  aria-label="Stylized map showing FitLife Health and Wellness Club located on King Fahd Road in Al Olaya District, Riyadh"
                  className="relative h-64 w-full bg-slate-100 dark:bg-navy-800"
                >
                  <svg
                    viewBox="0 0 480 280"
                    className="h-full w-full"
                    aria-hidden="true"
                  >
                    <rect
                      width="480"
                      height="280"
                      className="fill-slate-100 dark:fill-[#0b182b]"
                    />
                    {/* City blocks */}
                    <rect x="24" y="24" width="110" height="72" rx="6" className="fill-slate-200/80 dark:fill-navy-800" />
                    <rect x="160" y="24" width="90" height="72" rx="6" className="fill-slate-200/80 dark:fill-navy-800" />
                    <rect x="295" y="24" width="160" height="72" rx="6" className="fill-slate-200/80 dark:fill-navy-800" />
                    <rect x="24" y="122" width="110" height="130" rx="6" className="fill-slate-200/80 dark:fill-navy-800" />
                    <rect x="160" y="122" width="76" height="60" rx="6" className="fill-emerald-500/15 dark:fill-emerald-500/15" />
                    <rect x="295" y="122" width="160" height="60" rx="6" className="fill-slate-200/80 dark:fill-navy-800" />
                    <rect x="295" y="204" width="160" height="48" rx="6" className="fill-slate-200/80 dark:fill-navy-800" />
                    <rect x="160" y="204" width="76" height="48" rx="6" className="fill-slate-200/80 dark:fill-navy-800" />
                    {/* Major roads */}
                    <path
                      d="M 272 0 L 252 280"
                      strokeWidth="16"
                      className="stroke-white dark:stroke-navy-700"
                    />
                    <path
                      d="M 0 109 L 480 109"
                      strokeWidth="10"
                      className="stroke-white dark:stroke-navy-700"
                    />
                    <path
                      d="M 0 193 L 480 193"
                      strokeWidth="8"
                      className="stroke-white dark:stroke-navy-700"
                    />
                    <path
                      d="M 147 0 L 147 280"
                      strokeWidth="8"
                      className="stroke-white dark:stroke-navy-700"
                    />
                    {/* Road label */}
                    <text
                      x="252"
                      y="246"
                      transform="rotate(-86 252 246)"
                      className="fill-slate-500 dark:fill-slate-400 text-[10px] font-semibold tracking-wider"
                    >
                      KING FAHD RD
                    </text>
                    <text
                      x="312"
                      y="105"
                      className="fill-slate-500 dark:fill-slate-400 text-[9px] font-medium tracking-wider"
                    >
                      AL OLAYA ST
                    </text>
                  </svg>

                  {/* Location Pin */}
                  <div className="pointer-events-none absolute left-[41%] top-[53%] -translate-x-1/2 -translate-y-full flex flex-col items-center">
                    <div className="rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white shadow-md dark:bg-emerald-500 dark:text-navy-950 whitespace-nowrap">
                      FitLife Club
                    </div>
                    <span className="mt-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 ring-4 ring-emerald-500/25 dark:bg-emerald-400" />
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-border bg-card px-5 py-3 text-xs text-muted-foreground">
                  <span>Al Olaya District · Map preview</span>
                  <span className="font-mono tabular-nums">{CLUB_CONTACT.coordinates}</span>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
