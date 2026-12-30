const buttons = document.querySelectorAll('.filter-btn');
const links = document.querySelectorAll('.dl-link');
const status = document.querySelector('#filter-status');

const labels = {
  all: 'Tutti i formati disponibili per ogni guida.',
  color: 'Evidenziato: PDF a colori (lettura a schermo e distribuzione digitale).',
  bw: 'Evidenziato: stampa bianco e nero (fondo bianco senza grigi pieni).',
  easy: 'Evidenziato: Alta leggibilità (corpo 12pt, sfondo crema, senza sillabazione).',
  'easy-print': 'Evidenziato: Alta leggibilità stampa (12pt, fondo bianco B/N, ideale su carta bianca o avorio opaca).',
  md: 'Evidenziato: Markdown sorgente (lettura rapida e consultazione testuale).',
};

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const selected = btn.dataset.format || 'all';
    buttons.forEach((b) => {
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
    });
    links.forEach((link) => {
      const fmt = link.dataset.format;
      if (selected === 'all') {
        link.classList.remove('is-highlighted', 'is-dimmed');
      } else if (fmt === selected) {
        link.classList.add('is-highlighted');
        link.classList.remove('is-dimmed');
      } else {
        link.classList.remove('is-highlighted');
        link.classList.add('is-dimmed');
      }
    });
    if (status) {
      status.textContent = labels[selected] || labels.all;
    }
  });
});
