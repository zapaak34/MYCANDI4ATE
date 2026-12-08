import { validateSubmission, type Submission } from '../lib/forms';

function setStatus(el: HTMLElement | null, state: 'ok' | 'error', msg: string) {
  if (!el) return;
  el.dataset.state = state;
  el.textContent = msg;
}

export function bindForm(form: HTMLFormElement) {
  if (form.dataset.bound === '1') return;
  form.dataset.bound = '1';
  const status = form.querySelector<HTMLElement>('[data-status]');
  const failed = form.dataset.msgErr || 'Erreur. Réessayez plus tard.';
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries()) as unknown as Submission;
    data.type = form.dataset.form || 'contact';
    const consentEl = form.querySelector<HTMLInputElement>('input[name="consent"]');
    data.consent = Boolean(consentEl?.checked);
    data.consent_text = form.dataset.consentText || '';
    data.submission_id = crypto.randomUUID();
    data.lang = document.documentElement.lang;
    data.page = location.href;

    const errors = validateSubmission(data);
    if (errors.length) {
      setStatus(status, 'error', form.dataset.msgInvalid || failed);
      return;
    }
    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (button) button.disabled = true;
    try {
      const res = await fetch(`/api/forms/${data.type}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && json.ok) {
        setStatus(status, 'ok', form.dataset.msgOk || 'Merci !');
        form.reset();
      } else {
        setStatus(status, 'error', failed);
      }
    } catch {
      setStatus(status, 'error', failed);
    } finally {
      if (button) button.disabled = false;
    }
  });
}
