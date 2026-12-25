import { PACKAGES, PackageId, STUDIO_CONTACT } from '../data/studioData';

export interface BookingFormValues {
  name: string;
  contact: string;
  packageId: PackageId;
  message: string;
}

export interface BookingValidationErrors {
  name?: string;
  contact?: string;
  message?: string;
}

export function getPackageLabel(packageId: PackageId): string {
  const pkg = PACKAGES.find((item) => item.id === packageId);
  if (!pkg) return '48-Hour Landing Page ($350)';
  return `${pkg.name} (${pkg.price})`;
}

export function validateBookingForm(values: BookingFormValues): BookingValidationErrors {
  const errors: BookingValidationErrors = {};
  const trimmedName = values.name.trim();
  const trimmedContact = values.contact.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (trimmedContact.length < 3) {
    errors.contact = 'Please enter your email address or business name.';
  } else if (trimmedContact.includes('@')) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedContact)) {
      errors.contact = 'Please enter a valid email address.';
    }
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please share a short project brief (at least 10 characters).';
  }

  return errors;
}

export function hasValidationErrors(errors: BookingValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function formatBookingBrief(values: BookingFormValues): string {
  const packageLabel = getPackageLabel(values.packageId);
  return [
    `Hello ${STUDIO_CONTACT.founder} (${STUDIO_CONTACT.brandName}),`,
    '',
    `I would like to book a project slot:`,
    `- Name: ${values.name.trim()}`,
    `- Email / Business: ${values.contact.trim()}`,
    `- Selected Package: ${packageLabel}`,
    '',
    `Project Brief:`,
    values.message.trim(),
  ].join('\n');
}

export function buildMailtoUrl(values: BookingFormValues): string {
  const packageLabel = getPackageLabel(values.packageId);
  const subject = `[${STUDIO_CONTACT.brandName}] New Inquiry — ${packageLabel} (${values.name.trim()})`;
  const body = formatBookingBrief(values);
  return `mailto:${STUDIO_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildWhatsAppUrl(values: BookingFormValues): string {
  const text = formatBookingBrief(values);
  return `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
