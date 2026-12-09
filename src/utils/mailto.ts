// Enquiries are handed to the visitor's mail app; there is no server-side mail pipeline.
export const CONTACT_EMAIL = 'thereelface@gmail.com';

export function openMailto(subject: string, body: string, to: string = CONTACT_EMAIL): void {
  const link = document.createElement('a');
  link.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  link.click();
}
