import {
  Check,
  CheckCircle2,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
  Sparkles,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { CARTOON_ASSETS, PACKAGES, PackageId, STUDIO_CONTACT } from '../data/studioData';
import {
  BookingFormValues,
  BookingValidationErrors,
  buildMailtoUrl,
  buildWhatsAppUrl,
  formatBookingBrief,
  getPackageLabel,
  hasValidationErrors,
  validateBookingForm,
} from '../utils/booking';

interface ContactSectionProps {
  selectedPackage: PackageId;
  onChangePackage: (packageId: PackageId) => void;
}

export function ContactSection({ selectedPackage, onChangePackage }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [submittedValues, setSubmittedValues] = useState<BookingFormValues | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    setSubmittedValues((prev) => (prev ? { ...prev, packageId: selectedPackage } : null));
  }, [selectedPackage]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values: BookingFormValues = {
      name,
      contact,
      packageId: selectedPackage,
      message,
    };

    const validationErrors = validateBookingForm(values);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedValues(values);
    setCopiedBrief(false);
  };

  const handleCopyBrief = async () => {
    if (!submittedValues) return;
    const text = formatBookingBrief(submittedValues);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      setCopiedBrief(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_CONTACT.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-b border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#121118] transition-colors"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Direct Channels + QR Outro Card */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium tracking-wider text-[#6D4EA6] dark:text-[#B39AE3]">
              Direct Booking &amp; Reach Me
            </p>
            <h2 className="font-display text-balance-heading mt-2 text-3xl font-bold tracking-tight text-[#121118] dark:text-[#F0EFEA] sm:text-4xl">
              Ready to upgrade your digital presence?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4E4A5C] dark:text-[#C8C3D6]">
              Send a quick project brief to reserve one of this week&apos;s 48-hour build slots, or scan the QR card to connect directly.
            </p>

            {/* Free Mini-Audit Hook */}
            <div className="mt-6 rounded-2xl border border-[#6D4EA6]/25 dark:border-[#B39AE3]/30 bg-[#F0EFEA] dark:bg-[#16151C] p-5">
              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#6D4EA6] dark:text-[#B39AE3]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-sm font-bold text-[#121118] dark:text-[#F0EFEA]">
                    Free 3-Point Redesign Note
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#4E4A5C] dark:text-[#C8C3D6]">
                    Not ready to commit? Share your current URL—I&apos;ll reply with a free 3-point redesign note within 24 hours.
                  </p>
                </div>
              </div>
            </div>

            {/* Email & WhatsApp Cards */}
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-[#F0EFEA] dark:bg-[#0C0C10] p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs text-[#4E4A5C] dark:text-[#C8C3D6]">Email</p>
                    <a
                      href={`mailto:${STUDIO_CONTACT.email}`}
                      className="mt-1 inline-flex items-center gap-2 font-display text-base font-semibold text-[#121118] dark:text-[#F0EFEA] hover:text-[#6D4EA6] dark:hover:text-[#B39AE3] transition-colors break-all"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-[#6D4EA6] dark:text-[#B39AE3]" aria-hidden="true" />
                      <span>{STUDIO_CONTACT.email}</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#16151C] px-3 py-1.5 text-xs font-semibold text-[#121118] dark:text-[#F0EFEA] hover:border-[#6D4EA6] dark:hover:border-[#B39AE3] transition-colors whitespace-nowrap"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#6D4EA6] dark:text-[#B39AE3]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <a
                href={`https://wa.me/${STUDIO_CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-[#F0EFEA] dark:bg-[#0C0C10] p-5 hover:border-[#6D4EA6] dark:hover:border-[#B39AE3] transition-colors"
              >
                <div>
                  <p className="font-mono text-xs text-[#4E4A5C] dark:text-[#C8C3D6]">WhatsApp</p>
                  <p className="mt-1 inline-flex items-center gap-2 font-display text-base font-semibold tabular-nums text-[#121118] dark:text-[#F0EFEA]">
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#6D4EA6] dark:text-[#B39AE3]" aria-hidden="true" />
                    <span>{STUDIO_CONTACT.whatsappDisplay}</span>
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#6D4EA6] dark:text-[#B39AE3] whitespace-nowrap">
                  Chat Now
                </span>
              </a>

              {/* QR Code & Social Quick Card (Inspired by Reference Board 2) */}
              <div className="flex items-center gap-5 rounded-2xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-[#F0EFEA] dark:bg-[#0C0C10] p-5">
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-[rgba(18,17,24,0.1)] bg-white p-1.5">
                  <img
                    src={CARTOON_ASSETS.qrOutro}
                    alt="QR code to connect with Breatodox Studio"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-xs font-semibold text-[#6D4EA6] dark:text-[#B39AE3]">
                    @breatodox_
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4E4A5C] dark:text-[#C8C3D6]">
                    Scan QR or follow studio updates across Instagram, GitHub, and LinkedIn.
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <a
                      href={STUDIO_CONTACT.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Breatodox Studio on Instagram"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#16151C] text-[#121118] dark:text-[#F0EFEA] hover:border-[#6D4EA6] hover:text-[#6D4EA6] dark:hover:text-[#B39AE3] transition-colors"
                    >
                      <Instagram className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={STUDIO_CONTACT.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Nur Abdullah Kholiq on GitHub"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#16151C] text-[#121118] dark:text-[#F0EFEA] hover:border-[#6D4EA6] hover:text-[#6D4EA6] dark:hover:text-[#B39AE3] transition-colors"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={STUDIO_CONTACT.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Nur Abdullah Kholiq on LinkedIn"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#16151C] text-[#121118] dark:text-[#F0EFEA] hover:border-[#6D4EA6] hover:text-[#6D4EA6] dark:hover:text-[#B39AE3] transition-colors"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Booking Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-[#F0EFEA] dark:bg-[#0C0C10] p-6 sm:p-8">
              {!submittedValues ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-semibold text-[#121118] dark:text-[#F0EFEA]"
                      >
                        Name
                      </label>
                      <input
                        id="booking-name"
                        name="name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Dr. Clara / Alex Rivera"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'booking-name-error' : undefined}
                        className="mt-2 block min-h-[46px] w-full rounded-xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#16151C] px-4 py-2.5 text-sm text-[#121118] dark:text-[#F0EFEA] placeholder:text-[#4E4A5C]/60 dark:placeholder:text-[#C8C3D6]/50 focus:border-[#6D4EA6] dark:focus:border-[#B39AE3] focus:outline-none focus:ring-2 focus:ring-[#6D4EA6]/20"
                      />
                      {errors.name && (
                        <p id="booking-name-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-contact"
                        className="block text-sm font-semibold text-[#121118] dark:text-[#F0EFEA]"
                      >
                        Email / Business
                      </label>
                      <input
                        id="booking-contact"
                        name="contact"
                        type="text"
                        value={contact}
                        onChange={(e) => {
                          setContact(e.target.value);
                          if (errors.contact) setErrors((prev) => ({ ...prev, contact: undefined }));
                        }}
                        placeholder="you@clinic.com or Clinic Name"
                        aria-invalid={Boolean(errors.contact)}
                        aria-describedby={errors.contact ? 'booking-contact-error' : undefined}
                        className="mt-2 block min-h-[46px] w-full rounded-xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#16151C] px-4 py-2.5 text-sm text-[#121118] dark:text-[#F0EFEA] placeholder:text-[#4E4A5C]/60 dark:placeholder:text-[#C8C3D6]/50 focus:border-[#6D4EA6] dark:focus:border-[#B39AE3] focus:outline-none focus:ring-2 focus:ring-[#6D4EA6]/20"
                      />
                      {errors.contact && (
                        <p id="booking-contact-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                          {errors.contact}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-package"
                      className="block text-sm font-semibold text-[#121118] dark:text-[#F0EFEA]"
                    >
                      Package Selection
                    </label>
                    <select
                      id="booking-package"
                      name="package"
                      value={selectedPackage}
                      onChange={(e) => onChangePackage(e.target.value as PackageId)}
                      className="mt-2 block min-h-[46px] w-full rounded-xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#16151C] px-4 py-2.5 text-sm font-medium text-[#121118] dark:text-[#F0EFEA] focus:border-[#6D4EA6] dark:focus:border-[#B39AE3] focus:outline-none focus:ring-2 focus:ring-[#6D4EA6]/20"
                    >
                      {PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.name} — {pkg.price}
                        </option>
                      ))}
                      <option value="free-audit">Free 3-Point Redesign Note (URL Review)</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block text-sm font-semibold text-[#121118] dark:text-[#F0EFEA]"
                    >
                      URL / Brief Message
                    </label>
                    <textarea
                      id="booking-message"
                      name="message"
                      rows={5}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Paste your website URL for the free audit, or tell me about your clinic or startup."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'booking-message-error' : undefined}
                      className="mt-2 block w-full rounded-xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#16151C] px-4 py-3 text-sm text-[#121118] dark:text-[#F0EFEA] placeholder:text-[#4E4A5C]/60 dark:placeholder:text-[#C8C3D6]/50 focus:border-[#6D4EA6] dark:focus:border-[#B39AE3] focus:outline-none focus:ring-2 focus:ring-[#6D4EA6]/20"
                    />
                    {errors.message && (
                      <p id="booking-message-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#6D4EA6] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5B3F90] transition-colors whitespace-nowrap shadow-xs"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Prepare Booking Brief</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-6" aria-live="polite">
                  <div className="flex items-start gap-3 rounded-xl border border-[#6D4EA6]/30 dark:border-[#B39AE3]/30 bg-white dark:bg-[#16151C] p-4">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#6D4EA6] dark:text-[#B39AE3]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-base font-bold text-[#121118] dark:text-[#F0EFEA]">
                        Your brief is ready to send
                      </h3>
                      <p className="mt-1 text-sm text-[#4E4A5C] dark:text-[#C8C3D6]">
                        Choose WhatsApp or Email below to open a pre-filled message straight to{' '}
                        {STUDIO_CONTACT.founder}.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 border-y border-[rgba(18,17,24,0.1)] dark:border-[rgba(240,239,234,0.1)] py-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="font-mono text-xs text-[#4E4A5C] dark:text-[#C8C3D6]">Name</dt>
                      <dd className="mt-1 font-medium text-[#121118] dark:text-[#F0EFEA]">{submittedValues.name}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs text-[#4E4A5C] dark:text-[#C8C3D6]">Email / Business</dt>
                      <dd className="mt-1 font-medium text-[#121118] dark:text-[#F0EFEA]">{submittedValues.contact}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="font-mono text-xs text-[#4E4A5C] dark:text-[#C8C3D6]">Selected Package / Audit</dt>
                      <dd className="mt-1 font-semibold text-[#6D4EA6] dark:text-[#B39AE3]">
                        {submittedValues.packageId === 'free-audit'
                          ? 'Free 3-Point Redesign Note (URL Review)'
                          : getPackageLabel(submittedValues.packageId)}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="font-mono text-xs text-[#4E4A5C] dark:text-[#C8C3D6]">URL / Brief Message</dt>
                      <dd className="mt-1 whitespace-pre-line text-[#4E4A5C] dark:text-[#C8C3D6]">
                        {submittedValues.message}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(submittedValues)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#6D4EA6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5B3F90] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>

                    <a
                      href={buildMailtoUrl(submittedValues)}
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#6D4EA6] dark:border-[#B39AE3] bg-white dark:bg-[#16151C] px-5 py-2.5 text-sm font-semibold text-[#6D4EA6] dark:text-[#B39AE3] hover:bg-[#B39AE3]/10 transition-colors whitespace-nowrap"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Send via Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#16151C] px-4 py-2.5 text-sm font-semibold text-[#121118] dark:text-[#F0EFEA] hover:border-[#6D4EA6] dark:hover:border-[#B39AE3] transition-colors whitespace-nowrap"
                    >
                      {copiedBrief ? (
                        <>
                          <Check className="h-4 w-4 text-[#6D4EA6] dark:text-[#B39AE3]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Brief</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => setSubmittedValues(null)}
                      className="text-sm font-semibold text-[#4E4A5C] dark:text-[#C8C3D6] hover:text-[#121118] dark:hover:text-[#F0EFEA] underline underline-offset-4"
                    >
                      Edit brief details
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
