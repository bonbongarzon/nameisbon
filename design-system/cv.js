// CV request: a short form that writes the email for the visitor. Nothing is sent from this page.
(() => {
  const EMAIL = 'bonbongarzon18@gmail.com';
  const dialog = document.querySelector('.cv');
  if (!dialog || !dialog.showModal) return; // the buttons stay plain mailto links
  const form = dialog.querySelector('form');
  const ready = dialog.querySelector('.cv__ready');
  const preview = dialog.querySelector('.cv__preview');
  const gmail = dialog.querySelector('[data-cv-gmail]');
  const mail = dialog.querySelector('[data-cv-mail]');
  const copy = dialog.querySelector('[data-cv-copy]');
  let message = '';

  document.querySelectorAll('[data-cv-open]').forEach(button => button.addEventListener('click', event => {
    event.preventDefault();
    form.hidden = false;
    ready.hidden = true;
    dialog.showModal();
  }));
  dialog.querySelector('[data-cv-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const value = name => form.elements[name].value.trim();
    const subject = `CV request from ${value('name')}, ${value('company')}`;
    const body = `Hi Bonbon,\n\nI'm ${value('name')} from ${value('company')}. I saw your portfolio and would like a copy of your CV for ${value('reason')}.\n\nYou can reach me at ${value('email')}.\n\nThank you!`;
    message = `To: ${EMAIL}\nSubject: ${subject}\n\n${body}`;
    preview.textContent = message;
    mail.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    gmail.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    copy.textContent = 'Copy message';
    form.hidden = true;
    ready.hidden = false;
    mail.focus();
  });

  copy.addEventListener('click', () => {
    navigator.clipboard.writeText(message).then(
      () => { copy.textContent = 'Copied'; },
      () => { copy.textContent = 'Select the text above to copy'; });
  });
})();
