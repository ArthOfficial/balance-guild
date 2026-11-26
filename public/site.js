const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navigation.classList.toggle('open', open);
}

toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') === 'false'));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});

document.querySelectorAll('[data-copy-address]').forEach(button => {
  const label = button.querySelector('[data-copy-label]');
  const initial = label.textContent;
  const feedback = button.closest('[data-copy-group]').querySelector('[data-copy-feedback]');
  let timer;
  button.addEventListener('click', async () => {
    clearTimeout(timer);
    const address = button.dataset.copyAddress;
    try {
      await navigator.clipboard.writeText(address);
      button.classList.add('is-copied');
      label.textContent = 'Copied!';
      feedback.textContent = 'Server IP copied.';
    } catch {
      button.classList.remove('is-copied');
      label.textContent = initial;
      feedback.textContent = `Copy manually: ${address}`;
    }
    timer = setTimeout(() => {
      button.classList.remove('is-copied');
      label.textContent = initial;
      feedback.textContent = '';
    }, 3500);
  });
});

const connection = document.querySelector('[data-connection]');
if (connection) {
  const state = connection.querySelector('[data-probe-state]');
  const players = connection.querySelector('[data-probe-players]');
  const labels = { online: 'Online', 'no-response': 'No public response', unavailable: 'Check unavailable' };
  fetch('/api/status').then(response => {
    if (!response.ok) throw new Error('Connection check failed');
    return response.json();
  }).then(data => {
    const count = Number.isInteger(data.players) ? data.players.toLocaleString() : null;
    state.textContent = !players && data.state === 'online' && count !== null ? `${count} online` : labels[data.state] ?? labels.unavailable;
    state.classList.toggle('online', data.state === 'online');
    if (players) players.textContent = count ?? '—';
  }).catch(() => { state.textContent = labels.unavailable; });
}
