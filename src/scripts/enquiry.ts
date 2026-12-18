/**
 * Enquiry form behaviour — static-site honest handling.
 * The form never sends anything to a server: it validates in the browser
 * with inline, accessible per-field errors, assembles the message, and
 * opens WhatsApp or the visitor's email app (or copies the message).
 * Nothing is stored, and no fake success state is ever shown.
 */

interface EnquiryFields {
  name: string;
  business: string;
  email: string;
  interest: string;
  message: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function initEnquiry(): void {
  const form = document.querySelector<HTMLFormElement>('[data-enquiry]');
  if (!form) return;

  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const copyStatus = form.querySelector<HTMLElement>('[data-copy-status]');
  const waNumber = form.dataset.wa ?? '923190091457';
  const email = form.dataset.email ?? 'officialtrlservice@gmail.com';

  // ── Inline error helpers ──────────────────────────────────────────────
  const errorEl = (id: string): HTMLElement | null =>
    form.querySelector<HTMLElement>(`[data-error-for="${id}"]`);

  const setError = (id: string, message: string): void => {
    const input = form.querySelector<HTMLElement>(`#${id}`);
    const slot = errorEl(id);
    if (slot) {
      slot.textContent = message;
      slot.hidden = false;
    }
    if (input) {
      input.setAttribute('aria-invalid', 'true');
      const described = (input.getAttribute('aria-describedby') ?? '')
        .split(/\s+/)
        .filter((t) => t && t !== `${id}-error`);
      input.setAttribute('aria-describedby', [...described, `${id}-error`].join(' '));
    }
  };

  const clearError = (id: string): void => {
    const input = form.querySelector<HTMLElement>(`#${id}`);
    const slot = errorEl(id);
    if (slot) {
      slot.textContent = '';
      slot.hidden = true;
    }
    if (input) {
      input.removeAttribute('aria-invalid');
      const described = (input.getAttribute('aria-describedby') ?? '')
        .split(/\s+/)
        .filter((t) => t && t !== `${id}-error`);
      if (described.length) input.setAttribute('aria-describedby', described.join(' '));
      else input.removeAttribute('aria-describedby');
    }
  };

  const required: [string, string][] = [
    ['enq-name', 'Please add your name so we know who we are replying to.'],
    ['enq-interest', 'Please choose the area this is about.'],
    ['enq-message', 'Please describe what you are trying to do — two sentences is enough.'],
  ];

  // Clear a field's error as soon as the visitor edits it.
  form.addEventListener(
    'input',
    (e) => {
      const t = e.target as HTMLElement;
      if (t.id) clearError(t.id);
    },
    true,
  );
  form.addEventListener(
    'change',
    (e) => {
      const t = e.target as HTMLElement;
      if (t.id) clearError(t.id);
    },
    true,
  );

  const read = (): EnquiryFields | null => {
    // Honeypot: humans never see this field. Scripts that fill it are
    // ignored silently — no link is opened and nothing is announced.
    const honeypot = form.querySelector<HTMLInputElement>('#enq-company');
    if (honeypot?.value.trim()) return null;

    const data = new FormData(form);
    const fields: EnquiryFields = {
      name: String(data.get('name') ?? '').trim(),
      business: String(data.get('business') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      interest: String(data.get('interest') ?? '').trim(),
      message: String(data.get('message') ?? '').trim(),
    };

    let ok = true;
    for (const [id, message] of required) {
      const value =
        id === 'enq-name' ? fields.name : id === 'enq-interest' ? fields.interest : fields.message;
      if (!value) {
        setError(id, message);
        ok = false;
      } else {
        clearError(id);
      }
    }
    if (fields.email && !EMAIL_RE.test(fields.email)) {
      setError('enq-email', 'That email address does not look right — check it, or leave it blank.');
      ok = false;
    } else {
      clearError('enq-email');
    }

    if (!ok) {
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return null;
    }
    return fields;
  };

  const compose = (f: EnquiryFields): string => {
    const lines = [
      'Hello TRL, I would like to start a free conversation about a project.',
      '',
      `Name: ${f.name}`,
      f.business ? `Business / project: ${f.business}` : '',
      f.email ? `Reply to (email): ${f.email}` : '',
      `Area of interest: ${f.interest}`,
      '',
      'What I am trying to do:',
      f.message,
      '',
      'I understand paid work is proposed in writing — with scope, deliverables, timeline, fixed price, payment schedule and exclusions — and starts only after I approve it.',
    ];
    return lines.filter((l) => l !== '').join('\n').replace(/\n{3,}/g, '\n\n');
  };

  const show = (text: string): void => {
    if (!status) return;
    status.hidden = false;
    status.textContent = text;
  };

  // ── Copy message ──────────────────────────────────────────────────────
  const copyBtn = form.querySelector<HTMLButtonElement>('[data-copy-message]');
  copyBtn?.addEventListener('click', async () => {
    const fields = read();
    if (!fields) {
      if (copyStatus) copyStatus.textContent = 'Fill in the required fields first, then copy.';
      return;
    }
    const text = compose(fields);
    try {
      await navigator.clipboard.writeText(text);
      if (copyStatus) copyStatus.textContent = 'Copied — paste it anywhere.';
    } catch {
      // Fallback for browsers without the async clipboard API.
      try {
        const probe = document.createElement('textarea');
        probe.value = text;
        probe.setAttribute('readonly', '');
        probe.style.position = 'fixed';
        probe.style.opacity = '0';
        document.body.append(probe);
        probe.select();
        // execCommand is deprecated but remains the widest fallback.
        const legacy = document as Document & { execCommand?: (command: string) => boolean };
        const done = legacy.execCommand?.('copy') ?? false;
        probe.remove();
        if (copyStatus) {
          copyStatus.textContent = done
            ? 'Copied — paste it anywhere.'
            : 'Copying was blocked — use one of the send buttons instead.';
        }
      } catch {
        if (copyStatus) copyStatus.textContent = 'Copying was blocked — use one of the send buttons instead.';
      }
    }
  });

  // ── Submit ────────────────────────────────────────────────────────────
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = read();
    if (!fields) return;

    const send = (e.submitter as HTMLElement | null)?.dataset.send ?? 'wa';
    const body = compose(fields);

    if (send === 'mail') {
      const subject = `Project enquiry — ${fields.name}${fields.business ? ` (${fields.business})` : ''}`;
      const href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      show('Opening your email app with the message ready — press send there to reach TRL. Nothing was stored on this website.');
      window.location.href = href;
      return;
    }

    const href = `https://wa.me/${waNumber}?text=${encodeURIComponent(body)}`;
    show('Opening WhatsApp with the message ready — press send there to reach TRL. Nothing was stored on this website.');
    window.open(href, '_blank', 'noopener,noreferrer');
  });
}
