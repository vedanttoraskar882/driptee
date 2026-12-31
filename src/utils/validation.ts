export interface ValidationErrors {
  [field: string]: string;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function validateContactForm(values: {
  name: string;
  email: string;
  phone?: string;
  message: string;
}): ValidationErrors {
  const errors: ValidationErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.phone?.trim() && !isValidPhone(values.phone)) {
    errors.phone = 'Please enter a valid phone / WhatsApp number.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please share a few words about your enquiry (at least 10 characters).';
  }
  return errors;
}

export function validateGiftingForm(values: {
  name: string;
  email: string;
  phone: string;
  occasion: string;
  quantity: string;
  details: string;
}): ValidationErrors {
  const errors: ValidationErrors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!isValidEmail(values.email)) errors.email = 'Please enter a valid email address.';
  if (!isValidPhone(values.phone)) errors.phone = 'Please enter a valid WhatsApp / phone number.';
  if (!values.occasion.trim()) errors.occasion = 'Please select an enquiry type.';
  if (!values.quantity.trim()) errors.quantity = 'Please enter an estimated quantity.';
  if (values.details.trim().length < 10) {
    errors.details = 'Please describe your preferred pieces, colours, or timeline.';
  }
  return errors;
}
