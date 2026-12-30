# Collana Inclusività

Catalogo online: https://inclusivita.github.io · Licenza: [CC BY-ND 4.0](LICENSE)

Raccolta di guide divulgative e operative gratuite in italiano standard neutro rispetto al genere, curate da **Luca Triferò**. Ogni guida è costruita a partire da fonti primarie verificabili (letteratura peer-reviewed, linee guida cliniche, enti istituzionali e normativa italiana vigente) ed è disponibile in cinque formati generati dallo stesso file sorgente Markdown:

- **PDF a colori** (lettura a schermo e distribuzione digitale)
- **PDF stampa B/N** (fondo bianco senza riempimenti grigi, copertina calibrata in scala di grigi)
- **PDF Alta leggibilità** (corpo `12pt`, interlinea `1.75`, sfondo crema, testo allineato a sinistra senza sillabazione, spaziatura allineata ai criteri BDA e WCAG 1.4.12)
- **PDF Alta leggibilità stampa** (stessi parametri BDA/WCAG `12pt`, fondo bianco B/N senza grigi pieni e copertina in scala di grigi, ideale su carta bianca o avorio opaca)
- **Markdown** (`.md`, UTF-8 senza BOM, fine riga LF)

## Guide disponibili (Versione 2027, aggiornata a gennaio)

1. **Fasi della vita e lavoro**
   - [Markdown](Fasi-della-vita-e-lavoro/Fasi-della-vita-e-lavoro.md)
   - [PDF a colori](Fasi-della-vita-e-lavoro/Fasi-della-vita-e-lavoro.pdf)
   - [PDF stampa B/N](Fasi-della-vita-e-lavoro/Fasi-della-vita-e-lavoro-stampa-bn.pdf)
   - [PDF Alta leggibilità](Fasi-della-vita-e-lavoro/Fasi-della-vita-e-lavoro-alta-leggibilita.pdf)
   - [PDF Alta leggibilità stampa](Fasi-della-vita-e-lavoro/Fasi-della-vita-e-lavoro-alta-leggibilita-stampa.pdf)
2. **Neurodivergenze nella vita quotidiana e sul lavoro**
   - [Markdown](Neurodivergenze-nella-vita-quotidiana-e-sul-lavoro/Neurodivergenze-nella-vita-quotidiana-e-sul-lavoro.md)
   - [PDF a colori](Neurodivergenze-nella-vita-quotidiana-e-sul-lavoro/Neurodivergenze-nella-vita-quotidiana-e-sul-lavoro.pdf)
   - [PDF stampa B/N](Neurodivergenze-nella-vita-quotidiana-e-sul-lavoro/Neurodivergenze-nella-vita-quotidiana-e-sul-lavoro-stampa-bn.pdf)
   - [PDF Alta leggibilità](Neurodivergenze-nella-vita-quotidiana-e-sul-lavoro/Neurodivergenze-nella-vita-quotidiana-e-sul-lavoro-alta-leggibilita.pdf)
   - [PDF Alta leggibilità stampa](Neurodivergenze-nella-vita-quotidiana-e-sul-lavoro/Neurodivergenze-nella-vita-quotidiana-e-sul-lavoro-alta-leggibilita-stampa.pdf)
3. **Disabilità, condizioni invisibili e salute mentale sul lavoro**
   - [Markdown](Disabilita-condizioni-invisibili-e-salute-mentale-sul-lavoro/Disabilita-condizioni-invisibili-e-salute-mentale-sul-lavoro.md)
   - [PDF a colori](Disabilita-condizioni-invisibili-e-salute-mentale-sul-lavoro/Disabilita-condizioni-invisibili-e-salute-mentale-sul-lavoro.pdf)
   - [PDF stampa B/N](Disabilita-condizioni-invisibili-e-salute-mentale-sul-lavoro/Disabilita-condizioni-invisibili-e-salute-mentale-sul-lavoro-stampa-bn.pdf)
   - [PDF Alta leggibilità](Disabilita-condizioni-invisibili-e-salute-mentale-sul-lavoro/Disabilita-condizioni-invisibili-e-salute-mentale-sul-lavoro-alta-leggibilita.pdf)
   - [PDF Alta leggibilità stampa](Disabilita-condizioni-invisibili-e-salute-mentale-sul-lavoro/Disabilita-condizioni-invisibili-e-salute-mentale-sul-lavoro-alta-leggibilita-stampa.pdf)
4. **Genere, identità, orientamenti e relazioni**
   - [Markdown](Genere-identita-orientamenti-e-relazioni/Genere-identita-orientamenti-e-relazioni.md)
   - [PDF a colori](Genere-identita-orientamenti-e-relazioni/Genere-identita-orientamenti-e-relazioni.pdf)
   - [PDF stampa B/N](Genere-identita-orientamenti-e-relazioni/Genere-identita-orientamenti-e-relazioni-stampa-bn.pdf)
   - [PDF Alta leggibilità](Genere-identita-orientamenti-e-relazioni/Genere-identita-orientamenti-e-relazioni-alta-leggibilita.pdf)
   - [PDF Alta leggibilità stampa](Genere-identita-orientamenti-e-relazioni/Genere-identita-orientamenti-e-relazioni-alta-leggibilita-stampa.pdf)

## Rigenerazione dei PDF

```powershell
python build-pdf.py
```

Flag opzionali: `--color`, `--bw`, `--easy`, `--easy-print` (e opzionalmente il nome di una singola guida).

## Trasparenza, limiti di responsabilità e correzioni

Queste guide sono un’iniziativa personale e indipendente di divulgazione curata da **Luca Triferò**, realizzate sintetizzando le fonti citate e generando le illustrazioni di copertina e gli eventuali elementi grafici tramite strumenti digitali di intelligenza artificiale.

Non sono automaticamente fonte di verità né sostituiscono il parere di figure professionali e istituzionali preposte (medici, specialisti, medico competente, RLS/RLST, consulenti o patronati): ogni affermazione va sempre verificata analizzando le fonti originali e con spirito critico personale.

Nei limiti consentiti dalla legge e in linea con la sezione 5 della licenza **Creative Commons Attribuzione, Non opere derivate 4.0 Internazionale (CC BY-ND 4.0)** (`https://creativecommons.org/licenses/by-nd/4.0/deed.it`), i contenuti sono forniti «così com’è», senza garanzie di esattezza assoluta o completezza e con esclusione di responsabilità per usi o interpretazioni improprie. Ogni segnalazione di errore o aggiornamento è sempre accolta volentieri e senza polemica tramite *Issues* o segnalazioni su questo repository (`https://github.com/inclusivita/inclusivita.github.io`).
