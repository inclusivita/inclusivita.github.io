/* Collana Inclusività · Vetrina 3D, anteprima formati, aspetto e lettore online */

(function () {
  'use strict';

  const STORAGE_KEY = 'inclusivita-theme';
  const READER_DEFAULT = 17;

  const VOLUMES = [
    {
      id: 'fasi',
      short: 'Fasi della vita',
      kicker: 'Lavoro e ciclo di vita',
      tab: 'Fasi della vita',
      title: 'Fasi della vita e lavoro',
      spine: '#3c4f8a',
      spinePx: 22,
      cover: '_risorse/copertine/Fasi-della-vita-e-lavoro.jpg',
      desc: 'Come cambiano energie, sonno, ormoni, attenzione e carichi familiari dai primi passi nel lavoro fino alla pensione.',
      formats: {
        color: 'Fasi-della-vita-e-lavoro/Fasi-della-vita-e-lavoro.pdf',
        bw: 'Fasi-della-vita-e-lavoro/Fasi-della-vita-e-lavoro-stampa-bn.pdf',
        easy: 'Fasi-della-vita-e-lavoro/Fasi-della-vita-e-lavoro-alta-leggibilita.pdf',
        'easy-print': 'Fasi-della-vita-e-lavoro/Fasi-della-vita-e-lavoro-alta-leggibilita-stampa.pdf',
        md: 'Fasi-della-vita-e-lavoro/Fasi-della-vita-e-lavoro.md'
      },
      toc: [
        '1. Premessa: perché parlare di fasi della vita sul lavoro',
        '2. Basi trasversali: corpo, mente e ormoni lungo tutta la vita lavorativa',
        '3. Fase 1. Giovinezza e ingresso nel mondo del lavoro (da circa 18 a 29 anni)',
        '4. Fase 2. Età adulta centrale, consolidamento e carichi di vita (da circa 30 a 45 anni)',
        '5. Fase 3. Mezza età e grandi transizioni ormonali (da circa 45 a 55+ anni)',
        '6. Fase 4. Maturità lavorativa, avanzare dell’età e pre-pensionamento (da circa 55 anni fino all’uscita)',
        '7. Dalla percezione alla relazione: guida pratica per persone, squadre e chi coordina',
        '8. Strumenti per RSA, RLS, sindacato, RSPP e organizzazione',
        '9. Glossario essenziale e dubbi frequenti',
        '10. Metodo, fonti di riferimento e trasparenza'
      ]
    },
    {
      id: 'neuro',
      short: 'Neurodivergenze',
      kicker: 'Mente e attenzione',
      tab: 'Neurodivergenze',
      title: 'Neurodivergenze nella vita quotidiana e sul lavoro',
      spine: '#4c3f7c',
      spinePx: 18,
      cover: '_risorse/copertine/Neurodivergenze-nella-vita-quotidiana-e-sul-lavoro.jpg',
      desc: 'ADHD, spettro autistico, DSA, stimoli sensoriali, comunicazione chiara e accorgimenti concreti per la vita di tutti i giorni.',
      formats: {
        color: 'Neurodivergenze-nella-vita-quotidiana-e-sul-lavoro/Neurodivergenze-nella-vita-quotidiana-e-sul-lavoro.pdf',
        bw: 'Neurodivergenze-nella-vita-quotidiana-e-sul-lavoro/Neurodivergenze-nella-vita-quotidiana-e-sul-lavoro-stampa-bn.pdf',
        easy: 'Neurodivergenze-nella-vita-quotidiana-e-sul-lavoro/Neurodivergenze-nella-vita-quotidiana-e-sul-lavoro-alta-leggibilita.pdf',
        'easy-print': 'Neurodivergenze-nella-vita-quotidiana-e-sul-lavoro/Neurodivergenze-nella-vita-quotidiana-e-sul-lavoro-alta-leggibilita-stampa.pdf',
        md: 'Neurodivergenze-nella-vita-quotidiana-e-sul-lavoro/Neurodivergenze-nella-vita-quotidiana-e-sul-lavoro.md'
      },
      toc: [
        '1. Premessa: che cosa significa neurodivergenza',
        '2. Come funzionano attenzione, funzioni esecutive, stimoli sensoriali e masking',
        '3. ADHD in età adulta: attenzione, tempo, energia e vita quotidiana',
        '4. Spettro autistico in età adulta: comunicazione, prevedibilità e ambienti',
        '5. DSA (dislessia, disortografia, disgrafia, discalculia) nella vita adulta e sul lavoro',
        '6. Accessibilità pratica: comunicazione chiara, riunioni, testi e ambiente sensoriale',
        '7. Dalla percezione alla relazione: guida pratica per persone, squadre e chi coordina',
        '8. Tutele, accomodamenti ragionevoli e strumenti sul lavoro',
        '9. Glossario essenziale e dubbi frequenti',
        '10. Metodo, fonti di riferimento e trasparenza'
      ]
    },
    {
      id: 'disabilita',
      short: 'Disabilità',
      kicker: 'Salute e accessibilità',
      tab: 'Disabilità',
      title: 'Disabilità, condizioni invisibili e salute mentale sul lavoro',
      spine: '#2e6171',
      spinePx: 16,
      cover: '_risorse/copertine/Disabilita-condizioni-invisibili-e-salute-mentale-sul-lavoro.jpg',
      desc: 'Barriere quotidiane, condizioni croniche, percorsi di cura, rientro dopo assenze lunghe, spazi e documenti accessibili.',
      formats: {
        color: 'Disabilita-condizioni-invisibili-e-salute-mentale-sul-lavoro/Disabilita-condizioni-invisibili-e-salute-mentale-sul-lavoro.pdf',
        bw: 'Disabilita-condizioni-invisibili-e-salute-mentale-sul-lavoro/Disabilita-condizioni-invisibili-e-salute-mentale-sul-lavoro-stampa-bn.pdf',
        easy: 'Disabilita-condizioni-invisibili-e-salute-mentale-sul-lavoro/Disabilita-condizioni-invisibili-e-salute-mentale-sul-lavoro-alta-leggibilita.pdf',
        'easy-print': 'Disabilita-condizioni-invisibili-e-salute-mentale-sul-lavoro/Disabilita-condizioni-invisibili-e-salute-mentale-sul-lavoro-alta-leggibilita-stampa.pdf',
        md: 'Disabilita-condizioni-invisibili-e-salute-mentale-sul-lavoro/Disabilita-condizioni-invisibili-e-salute-mentale-sul-lavoro.md'
      },
      toc: [
        '1. Premessa: guardare le barriere, non solo la persona',
        '2. Disabilità visibili e barriere quotidiane: oltre i luoghi comuni',
        '3. Condizioni invisibili e patologie croniche sul lavoro',
        '4. Salute mentale sul lavoro: stress, burn-out, ansia, depressione e percorsi di cura',
        '5. Assenze lunghe, terapie salvavita e rientro graduale al lavoro',
        '6. Accessibilità pratica: spazi, postazioni, vista, udito e documenti',
        '7. Dalla percezione alla relazione: guida pratica per persone, squadre e chi coordina',
        '8. Quadro normativo, accomodamenti ragionevoli e figure di tutela',
        '9. Glossario essenziale e dubbi frequenti',
        '10. Metodo, fonti di riferimento e trasparenza'
      ]
    },
    {
      id: 'genere',
      short: 'Genere',
      kicker: 'Identità e relazioni',
      tab: 'Genere',
      title: 'Genere, identità, orientamenti e relazioni',
      spine: '#7d4363',
      spinePx: 12,
      cover: '_risorse/copertine/Genere-identita-orientamenti-e-relazioni.jpg',
      desc: 'Parole chiare e rispettose su caratteristiche sessuali, identità ed espressione di genere, orientamenti e modelli relazionali.',
      formats: {
        color: 'Genere-identita-orientamenti-e-relazioni/Genere-identita-orientamenti-e-relazioni.pdf',
        bw: 'Genere-identita-orientamenti-e-relazioni/Genere-identita-orientamenti-e-relazioni-stampa-bn.pdf',
        easy: 'Genere-identita-orientamenti-e-relazioni/Genere-identita-orientamenti-e-relazioni-alta-leggibilita.pdf',
        'easy-print': 'Genere-identita-orientamenti-e-relazioni/Genere-identita-orientamenti-e-relazioni-alta-leggibilita-stampa.pdf',
        md: 'Genere-identita-orientamenti-e-relazioni/Genere-identita-orientamenti-e-relazioni.md'
      },
      toc: [
        'Perché questa guida',
        'Il punto di partenza: cinque dimensioni distinte',
        '1. Sesso e caratteristiche sessuali',
        '2. Identità di genere',
        '3. Espressione di genere',
        '4. Affermazione di genere',
        '5. Orientamento sessuale e orientamento romantico',
        '6. Altre forme di attrazione',
        '7. Modelli relazionali',
        '8. Termini trasversali e acronimo LGBTQIA+',
        'Dubbi frequenti, chiariti in breve',
        'Pronomi e lingua italiana: come orientarsi con naturalezza',
        'Buone pratiche di rispetto',
        'Fonti e trasparenza editoriale'
      ]
    }
  ];

  const FORMATS = [
    { id: 'color', label: 'A colori', modeLabel: 'Edizione a colori', btn: 'Scarica PDF a colori', action: 'Scarica' },
    { id: 'bw', label: 'Stampa B/N', modeLabel: 'Stampa bianco e nero', btn: 'Scarica stampa B/N', action: 'Scarica' },
    { id: 'easy', label: 'Alta leggibilità', modeLabel: 'Alta leggibilità', btn: 'Scarica alta leggibilità', action: 'Scarica' },
    { id: 'easy-print', label: 'Alta legg. stampa', modeLabel: 'Alta leggibilità stampa', btn: 'Scarica alta legg. B/N', action: 'Scarica' },
    { id: 'md', label: 'Solo testo', modeLabel: 'Solo testo', btn: 'Apri versione testo', action: 'Apri' }
  ];

  const state = {
    idx: 0,
    fmt: 'color',
    previewFmt: 'color',
    theme: readSavedTheme(),
    dlgIdx: 0,
    dlgTab: 'toc',
    dlgScrollHeading: null,
    readerSize: READER_DEFAULT
  };

  const mdCache = new Map();
  let switchTimer = null;

  const root = document.documentElement;
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const heroSection = document.getElementById('vetrina');
  const bookScene = document.getElementById('book-scene');
  const dialog = document.getElementById('book-dialog');
  const dlgContent = document.getElementById('dlg-content');
  const dlgProgress = document.getElementById('dlg-progress');
  const dlgProgressBar = document.getElementById('dlg-progress-bar');
  const themePop = document.getElementById('theme-popover');
  const themeTrigger = document.getElementById('theme-trigger');

  function readSavedTheme() {
    try {
      const val = localStorage.getItem(STORAGE_KEY);
      if (val === 'light' || val === 'dark' || val === 'easy' || val === 'auto') {
        return val;
      }
    } catch (e) {}
    return 'auto';
  }

  function applyTheme(theme, persist) {
    state.theme = theme;
    root.setAttribute('data-theme', theme);
    if (metaScheme) {
      if (theme === 'light' || theme === 'easy') {
        metaScheme.setAttribute('content', 'light');
      } else if (theme === 'dark') {
        metaScheme.setAttribute('content', 'dark');
      } else {
        metaScheme.setAttribute('content', 'light dark');
      }
    }
    if (persist) {
      try {
        if (theme === 'auto') {
          localStorage.removeItem(STORAGE_KEY);
        } else {
          localStorage.setItem(STORAGE_KEY, theme);
        }
      } catch (e) {}
    }
    document.querySelectorAll('.theme-opt').forEach((btn) => {
      const active = btn.dataset.setTheme === theme;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      const chk = btn.querySelector('.theme-check');
      if (chk) chk.textContent = active ? '✓' : '';
    });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(raw) {
    const u = raw.trim();
    if (/^(https?:\/\/|mailto:)/i.test(u)) return u;
    return null;
  }

  function formatInline(raw) {
    const tokens = [];
    const stash = (html) => {
      const key = '\u0000T' + tokens.length + '\u0000';
      tokens.push(html);
      return key;
    };

    let s = escapeHtml(raw);
    s = s.replace(/`([^`]+)`/g, (_, code) => stash('<code>' + code + '</code>'));
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
      const ok = safeUrl(url.replace(/&amp;/g, '&'));
      if (!ok) return label;
      return stash('<a href="' + escapeHtml(ok) + '" target="_blank" rel="noopener noreferrer">' + label + '</a>');
    });
    s = s.replace(/(https?:\/\/[^\s<)»]+)/g, (m) => {
      const trimmed = m.replace(/[.,;:!?]+$/, '');
      const punct = m.slice(trimmed.length);
      const ok = safeUrl(trimmed.replace(/&amp;/g, '&'));
      if (!ok) return m;
      return stash('<a href="' + escapeHtml(ok) + '" target="_blank" rel="noopener noreferrer">' + trimmed + '</a>') + punct;
    });
    s = s.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
    s = s.replace(/(?<!\w)\[(\d{1,3})\](?!\()/g, '<sup class="cite">[$1]</sup>');

    return s.replace(/\u0000T(\d+)\u0000/g, (_, i) => tokens[Number(i)]);
  }

  function splitTableRow(line) {
    let t = line.trim();
    if (t.startsWith('|')) t = t.slice(1);
    if (t.endsWith('|')) t = t.slice(0, -1);
    return t.split('|').map((c) => c.trim());
  }

  function isTableSep(line) {
    return /^\|?[\s:-]+\|[\s|:-]*$/.test(line.trim()) && line.includes('-');
  }

  function parseGuideMarkdown(rawText) {
    const lines = rawText.replace(/\r\n?/g, '\n').split('\n');
    const out = [];
    const headings = [];
    let i = 0;

    while (i < lines.length && lines[i].trim() === '') i++;
    if (i < lines.length && lines[i].startsWith('# ')) i++;
    while (i < lines.length) {
      const t = lines[i].trim();
      if (t === '' || t.startsWith('>') || t === '---' || /^\*[^*].*[^*]\*$/.test(t)) {
        i++;
      } else {
        break;
      }
    }

    let skippingToc = false;
    let para = [];

    const flushPara = () => {
      if (para.length) {
        out.push('<p>' + formatInline(para.join(' ')) + '</p>');
        para = [];
      }
    };

    while (i < lines.length) {
      const trimmed = lines[i].trim();

      if (trimmed.startsWith('## ')) {
        flushPara();
        const title = trimmed.slice(3).trim();
        if (/^indice dei capitoli$/i.test(title)) {
          skippingToc = true;
          i++;
          continue;
        }
        skippingToc = false;
        const hid = 'sec-' + headings.length;
        headings.push({ id: hid, title });
        out.push('<h2 id="' + hid + '">' + formatInline(title) + '</h2>');
        i++;
        continue;
      }

      if (skippingToc) {
        i++;
        continue;
      }

      if (trimmed === '') {
        flushPara();
        i++;
        continue;
      }

      if (/^---+$/.test(trimmed)) {
        flushPara();
        out.push('<hr>');
        i++;
        continue;
      }

      if (trimmed.startsWith('### ')) {
        flushPara();
        out.push('<h3>' + formatInline(trimmed.slice(4).trim()) + '</h3>');
        i++;
        continue;
      }

      if (trimmed.startsWith('#### ')) {
        flushPara();
        out.push('<h4>' + formatInline(trimmed.slice(5).trim()) + '</h4>');
        i++;
        continue;
      }

      if (trimmed.startsWith('>')) {
        flushPara();
        const qLines = [];
        while (i < lines.length && lines[i].trim().startsWith('>')) {
          qLines.push(lines[i].trim().replace(/^>\s?/, ''));
          i++;
        }
        const qBlocks = [];
        let qp = [];
        qLines.forEach((ql) => {
          if (ql === '') {
            if (qp.length) {
              qBlocks.push('<p>' + formatInline(qp.join(' ')) + '</p>');
              qp = [];
            }
          } else {
            qp.push(ql);
          }
        });
        if (qp.length) qBlocks.push('<p>' + formatInline(qp.join(' ')) + '</p>');
        out.push('<blockquote>' + qBlocks.join('') + '</blockquote>');
        continue;
      }

      if (trimmed.includes('|') && i + 1 < lines.length && isTableSep(lines[i + 1])) {
        flushPara();
        const headers = splitTableRow(trimmed);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim().includes('|') && lines[i].trim() !== '') {
          rows.push(splitTableRow(lines[i]));
          i++;
        }
        let html = '<div class="reader-table-wrap"><table><thead><tr>';
        headers.forEach((h) => { html += '<th scope="col">' + formatInline(h) + '</th>'; });
        html += '</tr></thead><tbody>';
        rows.forEach((r) => {
          html += '<tr>';
          headers.forEach((_, ci) => { html += '<td>' + formatInline(r[ci] || '') + '</td>'; });
          html += '</tr>';
        });
        html += '</tbody></table></div>';
        out.push(html);
        continue;
      }

      if (/^[-*]\s+/.test(trimmed)) {
        flushPara();
        const items = [];
        while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
          const item = lines[i].trim().replace(/^[-*]\s+/, '');
          const chk = item.match(/^\[([ xX])\]\s+(.*)$/);
          if (chk) {
            const mark = chk[1].toLowerCase() === 'x' ? '☑ ' : '☐ ';
            items.push('<li class="reader-check">' + mark + formatInline(chk[2]) + '</li>');
          } else {
            items.push('<li>' + formatInline(item) + '</li>');
          }
          i++;
        }
        out.push('<ul>' + items.join('') + '</ul>');
        continue;
      }

      if (/^\d+\.\s+/.test(trimmed)) {
        flushPara();
        const items = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
          items.push('<li>' + formatInline(lines[i].trim().replace(/^\d+\.\s+/, '')) + '</li>');
          i++;
        }
        out.push('<ol>' + items.join('') + '</ol>');
        continue;
      }

      para.push(trimmed);
      i++;
    }

    flushPara();
    return { html: out.join('\n'), headings };
  }

  function renderBook3D(v, animate) {
    const book = document.getElementById('hero-book');
    if (!book) return;
    book.style.setProperty('--bd', v.spinePx + 'px');
    book.innerHTML =
      '<div class="book-back" style="--spine:' + v.spine + ';" aria-hidden="true"></div>' +
      '<div class="book-spine" style="--spine:' + v.spine + ';" aria-hidden="true">' +
        '<span class="book-spine-label">' + escapeHtml(v.short) + '</span>' +
      '</div>' +
      '<div class="book-pages-right" aria-hidden="true"></div>' +
      '<div class="book-pages-top" aria-hidden="true"></div>' +
      '<div class="book-pages-bottom" aria-hidden="true"></div>' +
      '<div class="book-front">' +
        '<span class="book-front-kicker">Collana Inclusività</span>' +
        '<span class="book-front-title">' + escapeHtml(v.title) + '</span>' +
        '<img class="book-front-art" src="' + v.cover + '" alt="Copertina di ' + escapeHtml(v.title) + '" width="1024" height="1024">' +
      '</div>';

    if (animate) {
      book.classList.add('is-switching');
      if (switchTimer) clearTimeout(switchTimer);
      switchTimer = setTimeout(() => {
        book.classList.remove('is-switching');
      }, 90);
    }
  }

  function renderPreview() {
    const v = VOLUMES[state.idx];
    const f = FORMATS.find((x) => x.id === state.previewFmt) || FORMATS[0];
    const sheet = document.getElementById('page-preview');
    const modeLabel = document.getElementById('sheet-mode-label');
    const cta = document.getElementById('preview-dl-link');

    if (sheet) sheet.setAttribute('data-mode', f.id);
    if (modeLabel) modeLabel.textContent = f.modeLabel;
    if (cta) {
      cta.setAttribute('href', v.formats[f.id]);
      cta.textContent = (f.id === 'md' ? 'Apri ' : 'Scarica ') + v.short + ' · ' + f.label + ' →';
    }

    document.querySelectorAll('[data-preview-fmt]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.previewFmt === f.id ? 'true' : 'false');
    });
  }

  function renderHero(animateBook) {
    const v = VOLUMES[state.idx];
    const f = FORMATS.find((x) => x.id === state.fmt) || FORMATS[0];

    if (heroSection) heroSection.setAttribute('data-vol', v.id);
    renderBook3D(v, animateBook);

    const bookBtn = document.getElementById('hero-book-btn');
    if (bookBtn) bookBtn.setAttribute('aria-label', 'Sfoglia o leggi ' + v.title);

    document.getElementById('hero-kicker').textContent = v.kicker;
    document.getElementById('hero-title').textContent = v.title;
    document.getElementById('hero-desc').textContent = v.desc;

    const dl = document.getElementById('hero-download');
    const dlLabel = document.getElementById('hero-download-label');
    if (dlLabel) dlLabel.textContent = f.btn;
    dl.setAttribute('href', v.formats[f.id]);

    document.querySelectorAll('[data-pick]').forEach((btn) => {
      btn.setAttribute('aria-pressed', Number(btn.dataset.pick) === state.idx ? 'true' : 'false');
    });

    document.querySelectorAll('[data-fmt]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.fmt === state.fmt ? 'true' : 'false');
    });

    renderPreview();
  }

  function updateReadingProgress() {
    if (!dlgProgress || !dlgProgressBar || state.dlgTab !== 'read') return;
    const max = dlgContent.scrollHeight - dlgContent.clientHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (dlgContent.scrollTop / max) * 100)) : 0;
    dlgProgressBar.style.width = pct.toFixed(1) + '%';
  }

  function updateDialogHeader(v) {
    document.getElementById('dlg-title').textContent = v.title;
    document.getElementById('dlg-tab-toc').setAttribute('aria-pressed', state.dlgTab === 'toc' ? 'true' : 'false');
    document.getElementById('dlg-tab-read').setAttribute('aria-pressed', state.dlgTab === 'read' ? 'true' : 'false');
    if (dlgProgress) {
      dlgProgress.classList.toggle('is-active', state.dlgTab === 'read');
    }
    if (dlgProgressBar && state.dlgTab !== 'read') {
      dlgProgressBar.style.width = '0%';
    }
  }

  function renderDialogToc(v) {
    const linksHtml = FORMATS.map((fmt) =>
      '<a class="toc-dl-link ui-focus" href="' + v.formats[fmt.id] + '">' +
        '<span>' + escapeHtml(fmt.label) + '</span>' +
        '<span class="toc-dl-action">' + escapeHtml(fmt.action) + '</span>' +
      '</a>'
    ).join('');

    const chaptersHtml = v.toc.map((title, idx) =>
      '<li><button type="button" class="toc-chapter-btn ui-focus" data-jump-idx="' + idx + '">' +
        escapeHtml(title) +
      '</button></li>'
    ).join('');

    dlgContent.innerHTML =
      '<div class="toc-grid" data-vol="' + v.id + '">' +
        '<div class="toc-side">' +
          '<div class="a4-thumb a4-thumb--lg">' +
            '<span class="a4-thumb-kicker">Collana Inclusività</span>' +
            '<span class="a4-thumb-title">' + escapeHtml(v.title) + '</span>' +
            '<img src="' + v.cover + '" alt="Copertina ' + escapeHtml(v.title) + '" width="1024" height="1024">' +
          '</div>' +
          '<div class="toc-dl-list">' + linksHtml + '</div>' +
        '</div>' +
        '<div class="toc-main">' +
          '<p class="toc-desc">' + escapeHtml(v.desc) + '</p>' +
          '<div class="toc-list-wrap">' +
            '<h3 class="toc-heading">Capitoli della guida</h3>' +
            '<ol class="toc-list">' + chaptersHtml + '</ol>' +
          '</div>' +
        '</div>' +
      '</div>';

    dlgContent.querySelectorAll('[data-jump-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.dlgScrollHeading = Number(btn.dataset.jumpIdx);
        state.dlgTab = 'read';
        renderDialog();
      });
    });
  }

  function renderParsedReader(v, parsed) {
    const opts = parsed.headings.map((h) =>
      '<option value="' + h.id + '">' + escapeHtml(h.title) + '</option>'
    ).join('');

    dlgContent.innerHTML =
      '<div class="reader-shell">' +
        '<div class="reader-toolbar">' +
          '<select id="rd-jump" class="reader-select ui-focus" aria-label="Vai a un capitolo">' +
            opts +
          '</select>' +
          '<div class="reader-size-group">' +
            '<button type="button" id="rd-dec" class="reader-size-btn ui-focus" aria-label="Testo più piccolo">A−</button>' +
            '<button type="button" id="rd-inc" class="reader-size-btn ui-focus" aria-label="Testo più grande">A+</button>' +
          '</div>' +
        '</div>' +
        '<div id="rd-body" class="reader-content" style="font-size:' + state.readerSize + 'px;">' +
          parsed.html +
        '</div>' +
      '</div>';

    const bodyEl = document.getElementById('rd-body');
    const jumpEl = document.getElementById('rd-jump');

    document.getElementById('rd-dec').addEventListener('click', () => {
      state.readerSize = Math.max(14, state.readerSize - 1);
      bodyEl.style.fontSize = state.readerSize + 'px';
      updateReadingProgress();
    });
    document.getElementById('rd-inc').addEventListener('click', () => {
      state.readerSize = Math.min(24, state.readerSize + 1);
      bodyEl.style.fontSize = state.readerSize + 'px';
      updateReadingProgress();
    });

    jumpEl.addEventListener('change', () => {
      const target = dlgContent.querySelector('#' + jumpEl.value);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    if (state.dlgScrollHeading !== null) {
      const idx = state.dlgScrollHeading;
      state.dlgScrollHeading = null;
      const h = parsed.headings[idx];
      if (h) {
        jumpEl.value = h.id;
        const target = dlgContent.querySelector('#' + h.id);
        if (target) target.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    }

    updateReadingProgress();
  }

  function renderDialogRead(v) {
    if (mdCache.has(v.id)) {
      renderParsedReader(v, mdCache.get(v.id));
      return;
    }

    dlgContent.innerHTML =
      '<div class="reader-shell">' +
        '<div class="reader-status"><p style="margin:0;">Caricamento del testo integrale…</p></div>' +
      '</div>';

    fetch(v.formats.md)
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.text();
      })
      .then((text) => {
        const parsed = parseGuideMarkdown(text);
        mdCache.set(v.id, parsed);
        if (dialog.open && state.dlgTab === 'read' && VOLUMES[state.dlgIdx].id === v.id) {
          renderParsedReader(v, parsed);
        }
      })
      .catch(() => {
        if (!dialog.open || state.dlgTab !== 'read' || VOLUMES[state.dlgIdx].id !== v.id) return;
        dlgContent.innerHTML =
          '<div class="reader-shell">' +
            '<div class="reader-status">' +
              '<p style="margin:0;">Non è stato possibile caricare la lettura integrale in questa finestra. Puoi aprire direttamente il file di testo o scaricare la versione PDF.</p>' +
              '<div class="hero-actions">' +
                '<a class="btn-primary ui-focus" href="' + v.formats.md + '">Apri la versione testo</a>' +
                '<a class="btn-secondary ui-focus" href="' + v.formats.color + '">Scarica PDF a colori</a>' +
              '</div>' +
            '</div>' +
          '</div>';
      });
  }

  function renderDialog() {
    const v = VOLUMES[state.dlgIdx];
    updateDialogHeader(v);
    dlgContent.scrollTop = 0;
    if (state.dlgTab === 'toc') {
      renderDialogToc(v);
    } else {
      renderDialogRead(v);
    }
  }

  function openDialog(idx, tab) {
    state.dlgIdx = idx;
    state.dlgTab = tab;
    state.dlgScrollHeading = null;
    renderDialog();
    if (!dialog.open) dialog.showModal();
  }

  function selectVolume(newIdx) {
    state.idx = (newIdx + VOLUMES.length) % VOLUMES.length;
    renderHero(true);
  }

  // Eventi vetrina e tastiera
  document.getElementById('prev-vol').addEventListener('click', () => selectVolume(state.idx - 1));
  document.getElementById('next-vol').addEventListener('click', () => selectVolume(state.idx + 1));

  const volTabsWrap = document.getElementById('vol-tabs');
  if (volTabsWrap) {
    volTabsWrap.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        selectVolume(state.idx + 1);
        const nextBtn = volTabsWrap.querySelector('[data-pick="' + state.idx + '"]');
        if (nextBtn) nextBtn.focus();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        selectVolume(state.idx - 1);
        const prevBtn = volTabsWrap.querySelector('[data-pick="' + state.idx + '"]');
        if (prevBtn) prevBtn.focus();
      }
    });
  }

  document.querySelectorAll('[data-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.dataset.pick);
      if (target !== state.idx) selectVolume(target);
    });
  });

  document.querySelectorAll('[data-fmt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.fmt = btn.dataset.fmt;
      state.previewFmt = btn.dataset.fmt;
      renderHero(false);
    });
  });

  document.querySelectorAll('[data-preview-fmt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.previewFmt = btn.dataset.previewFmt;
      state.fmt = btn.dataset.previewFmt;
      renderHero(false);
    });
  });

  // Tilt 3D leggero al movimento del mouse sullo stage
  const canHoverFine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const allowMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
  if (bookScene && canHoverFine && allowMotion) {
    bookScene.addEventListener('pointermove', (e) => {
      const r = bookScene.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      bookScene.style.setProperty('--ry', (nx * 10).toFixed(2) + 'deg');
      bookScene.style.setProperty('--rx', (ny * -6).toFixed(2) + 'deg');
    });
    bookScene.addEventListener('pointerleave', () => {
      bookScene.style.setProperty('--ry', '0deg');
      bookScene.style.setProperty('--rx', '0deg');
    });
  }

  document.getElementById('hero-book-btn').addEventListener('click', () => openDialog(state.idx, 'toc'));
  document.getElementById('hero-toc').addEventListener('click', () => openDialog(state.idx, 'toc'));
  document.getElementById('hero-read').addEventListener('click', () => openDialog(state.idx, 'read'));

  document.querySelectorAll('[data-card-toc]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openDialog(Number(el.dataset.cardToc), 'toc');
    });
  });

  document.querySelectorAll('[data-card-read]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openDialog(Number(el.dataset.cardRead), 'read');
    });
  });

  document.getElementById('dlg-tab-toc').addEventListener('click', () => {
    state.dlgTab = 'toc';
    renderDialog();
  });
  document.getElementById('dlg-tab-read').addEventListener('click', () => {
    state.dlgTab = 'read';
    state.dlgScrollHeading = null;
    renderDialog();
  });

  dlgContent.addEventListener('scroll', updateReadingProgress, { passive: true });

  // Popover Aspetto (con fallback se popover nativo non supportato)
  const hasPopover = 'popover' in HTMLElement.prototype;
  if (hasPopover && themePop) {
    themePop.addEventListener('toggle', (e) => {
      if (themeTrigger) {
        themeTrigger.setAttribute('aria-expanded', e.newState === 'open' ? 'true' : 'false');
      }
    });
  } else if (themeTrigger && themePop) {
    themeTrigger.addEventListener('click', () => {
      const open = themePop.classList.toggle('is-open');
      themeTrigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', (e) => {
      if (!themePop.contains(e.target) && !themeTrigger.contains(e.target)) {
        themePop.classList.remove('is-open');
        themeTrigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  document.querySelectorAll('.theme-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTheme(btn.dataset.setTheme, true);
      if (hasPopover && themePop && themePop.hidePopover) {
        try { themePop.hidePopover(); } catch (e) {}
      } else if (themePop) {
        themePop.classList.remove('is-open');
        if (themeTrigger) themeTrigger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) applyTheme(readSavedTheme(), false);
  });

  // Fallback light dismiss per browser senza <dialog closedby="any">
  if (dialog && !('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, d) => {
      const r = d.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressed = false;
    dialog.addEventListener('pointerdown', (e) => { pressed = outside(e, dialog); });
    dialog.addEventListener('pointerup', (e) => { if (pressed && outside(e, dialog)) dialog.close(); });
  }

  applyTheme(state.theme, false);
  renderHero(false);
})();
