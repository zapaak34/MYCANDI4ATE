export type FormType = 'newsletter' | 'contact' | 'report';

export interface Submission {
  type: FormType | string;
  email?: string;
  phone?: string;
  first_name?: string;
  name?: string;
  commune?: string;
  constituency?: string;
  message?: string;
  consent?: boolean | 'on' | 'true';
  website?: string;
  [key: string]: unknown;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Validation partagée client/n8n. Renvoie les codes d'erreur (vide = valide). */
export function validateSubmission(s: Submission): string[] {
  const errors: string[] = [];
  if (s.website && String(s.website).trim()) errors.push('honeypot');
  const consent = s.consent === true || s.consent === 'on' || s.consent === 'true';
  if (!consent) errors.push('consent');
  const email = typeof s.email === 'string' ? s.email.trim() : '';
  if (s.email !== undefined && !EMAIL.test(email)) errors.push('email');
  const message = typeof s.message === 'string' ? s.message.trim() : '';
  if (s.type === 'contact' && !message && !String(s.phone || '').trim()) errors.push('message');
  if (s.type === 'report' && message.length < 10) errors.push('message');
  if (message.length > 5000) errors.push('too_long');
  if (s.type === 'newsletter' && !EMAIL.test(email)) errors.push('email');
  return [...new Set(errors)];
}
