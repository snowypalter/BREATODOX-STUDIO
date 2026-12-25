import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  formatBookingBrief,
  getPackageLabel,
  hasValidationErrors,
  validateBookingForm,
} from './booking';

test('validateBookingForm rejects empty or too-short fields', () => {
  const errors = validateBookingForm({
    name: ' ',
    contact: 'ab',
    packageId: '48h-landing',
    message: 'Too short',
  });

  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.contact);
  assert.ok(errors.message);
});

test('validateBookingForm validates malformed email when @ is present', () => {
  const errors = validateBookingForm({
    name: 'Dr. Clara',
    contact: 'clara@invalid',
    packageId: 'brand-web-kit',
    message: 'Need a clean website for our physiotherapy clinic.',
  });

  assert.equal(hasValidationErrors(errors), true);
  assert.equal(errors.name, undefined);
  assert.ok(errors.contact);
  assert.equal(errors.message, undefined);
});

test('validateBookingForm accepts valid business name or valid email', () => {
  const errorsWithEmail = validateBookingForm({
    name: 'Dr. Clara',
    contact: 'clara@meridianclinic.com',
    packageId: '48h-landing',
    message: 'Looking to launch a clean booking landing page this week.',
  });
  assert.equal(hasValidationErrors(errorsWithEmail), false);

  const errorsWithBusiness = validateBookingForm({
    name: 'Ahmad',
    contact: 'Klinik Sehat Nusantara',
    packageId: 'custom-app-deck',
    message: 'We need an interactive patient triage web app prototype.',
  });
  assert.equal(hasValidationErrors(errorsWithBusiness), false);
});

test('buildMailtoUrl and buildWhatsAppUrl include encoded studio contact and package details', () => {
  const values = {
    name: 'Maya Lin',
    contact: 'maya@auradental.io',
    packageId: 'brand-web-kit' as const,
    message: 'Redesigning our dental clinic website and social kit.',
  };

  const mailto = buildMailtoUrl(values);
  assert.ok(mailto.startsWith('mailto:snowypalter@gmail.com?subject='));
  assert.ok(mailto.includes(encodeURIComponent('Full Brand & Web Kit ($650)')));
  assert.ok(mailto.includes(encodeURIComponent('Maya Lin')));

  const wa = buildWhatsAppUrl(values);
  assert.ok(wa.startsWith('https://wa.me/6287824890792?text='));
  assert.ok(wa.includes(encodeURIComponent('maya@auradental.io')));

  const brief = formatBookingBrief(values);
  assert.ok(brief.includes(getPackageLabel('brand-web-kit')));
  assert.ok(brief.includes('Redesigning our dental clinic website and social kit.'));
});
