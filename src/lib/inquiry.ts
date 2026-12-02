/** Shared validation for project inquiries (client and server). */
export type Inquiry = {
  name: string;
  email: string;
  company?: string;
  service?: string;
  budget?: string;
  message: string;
  locale?: string;
};

export type InquiryErrors = Partial<Record<"name" | "email" | "message", "required" | "invalidEmail" | "tooShort">>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInquiry(input: Partial<Inquiry>): InquiryErrors {
  const errors: InquiryErrors = {};
  if (!input.name?.trim()) errors.name = "required";
  if (!input.email?.trim()) errors.email = "required";
  else if (!EMAIL.test(input.email.trim())) errors.email = "invalidEmail";
  if (!input.message?.trim()) errors.message = "required";
  else if (input.message.trim().length < 20) errors.message = "tooShort";
  return errors;
}

export const MAX_FIELD = 5000;
