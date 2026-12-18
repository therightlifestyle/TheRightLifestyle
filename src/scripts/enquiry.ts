/**
 * Enquiry form behaviour — static-site honest handling.
 * The form never sends anything to a server: it validates in the browser,
 * assembles the message, and opens WhatsApp or the visitor's email app.
 * Nothing is stored, and no fake success state is ever shown.
 */

interface EnquiryFields {
  name: string;
  business: string;
  interest: string;
  message: string;
}

export function initEnquiry(): void {
  const form = document.querySelector<HTMLFormElement>('[data-enquiry]');
  if (!form) return;

  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const waNumber = form.dataset.wa ?? '923190091457';
  const email = form.dataset.email ?? 'officialtrlservice@gmail.com';

  const read = (): EnquiryFields | null => {
    const data = new FormData(form);
    const fields: EnquiryFields = {
      name: String(data.get('name') ?? '').trim(),
      business: String(data.get('business') ?? '').trim(),
      interest: String(data.get('interest') ?? '').trim(),
      message: String(data.get('message') ?? '').trim(),
    };
    if (!fields.name || !fields.interest || !fields.message) {
      form.reportValidity();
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
