/* Sends a form. Set NEXT_PUBLIC_FORM_URL to the client's form address before launch.
   Without it nothing leaves the browser, and the thank-you page says so. */
import { url } from './site';

export async function send(brief) {
  const to = process.env.NEXT_PUBLIC_FORM_URL;
  if (to) {
    const r = await fetch(to, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(brief) });
    if (!r.ok) throw new Error('The form could not be sent');
  }
  try {
    sessionStorage.setItem('brief', JSON.stringify({ ...brief, preview: !to }));
  } catch {}
  location.href = url('thanks');
}

/* Marks the fields that need attention and returns the first one */
export function check(form) {
  const errors = {};
  let first = null;
  for (const f of form.querySelectorAll('input,textarea')) {
    if (f.checkValidity()) continue;
    errors[f.id] = f.type === 'email' && f.value ? 'Check the email address' : 'Please fill this in';
    first ??= f;
  }
  return { errors, first };
}
