export function contact(signal: AbortSignal) {
  const status = document.querySelector('#contact-status');
  document.querySelector('#contact-preview')?.addEventListener('submit', event => {
    event.preventDefault();
    if (status) {
      status.textContent = 'Your message preview is ready. Inquiries will be delivered directly to the host team when communications open.';
    }
  }, { signal });
}
