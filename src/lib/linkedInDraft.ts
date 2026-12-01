import { availableStyleChoices } from '../data/linkedInStyles';

export interface LinkedInDraft {
  website: string;
  email: string;
  problem: string;
  styles: string[];
}

export const emptyDraft: LinkedInDraft = { website: '', email: '', problem: '', styles: [] };
const key = 'fastmedia:linkedin-enquiry:v1';
const maxAge = 7 * 24 * 60 * 60 * 1000;

export function clearDraft() {
  try { localStorage.removeItem(key); } catch { /* Storage may be disabled. */ }
}

export function readDraft(): LinkedInDraft {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return emptyDraft;
    const saved = JSON.parse(raw);
    if (Number.isFinite(saved.expires) && saved.expires > Date.now() &&
        typeof saved.website === 'string' && typeof saved.email === 'string' && typeof saved.problem === 'string') {
      return { website: saved.website.slice(0, 500), email: saved.email.slice(0, 200), problem: saved.problem.slice(0, 4500),
        styles: availableStyleChoices.filter(choice => Array.isArray(saved.styles) && saved.styles.includes(choice)) };
    }
  } catch { /* A missing or unreadable draft starts an empty form. */ }
  clearDraft();
  return emptyDraft;
}

export function saveDraft(draft: LinkedInDraft) {
  if (!draft.website && !draft.email && !draft.problem && !draft.styles.length) {
    clearDraft();
    return;
  }
  try {
    localStorage.setItem(key, JSON.stringify({ ...draft, expires: Date.now() + maxAge }));
  } catch { /* The form also works without local storage. */ }
}

export function normaliseWebsite(value: string) {
  const raw = value.trim();
  if (!raw || /[\s\\]/.test(raw)) return '';
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(raw) ? raw : 'https://' + raw);
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password ||
        !url.hostname.includes('.') || url.href.length > 500) return '';
    return url.href;
  } catch { return ''; }
}
