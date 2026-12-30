export interface QuoteFormValues {
  name: string;
  email: string;
  service: string;
  phone: string;
  message: string;
}

export type QuoteFormErrors = Partial<Record<keyof QuoteFormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+]?[\d\s().-]{7,20}$/;

export function validateEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) return 'Email address is required.';
  if (!EMAIL_PATTERN.test(trimmed)) return 'Please enter a valid email address.';
  return null;
}

export function validateQuoteForm(values: QuoteFormValues): QuoteFormErrors {
  const errors: QuoteFormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const emailError = validateEmail(values.email);
  if (emailError) {
    errors.email = emailError;
  }

  if (!values.service.trim()) {
    errors.service = 'Please select or enter a service.';
  }

  const trimmedPhone = values.phone.trim();
  if (!trimmedPhone) {
    errors.phone = 'Phone number is required.';
  } else if (!PHONE_PATTERN.test(trimmedPhone)) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please describe your project (at least 10 characters).';
  }

  return errors;
}

export function isQuoteFormValid(errors: QuoteFormErrors): boolean {
  return Object.keys(errors).length === 0;
}
