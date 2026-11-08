---
name: SmartSet
description: Suite di web app per il set indipendente, impaginata come un piano di lavorazione.
colors:
  paper: "#F4F1EA"
  paper-deep: "#E9E3D6"
  ink: "#1C1C1C"
  ink-soft: "#4A4740"
  strip-white: "#FFFFFF"
  strip-yellow: "#F7D44C"
  strip-blue: "#3B5BA9"
  strip-green: "#3F7A45"
  strip-salmon: "#F2A99A"
  strip-beige: "#E2DACA"
  cue: "#B62A23"
typography:
  display:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(3.75rem, 9vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.84
    letterSpacing: "0.005em"
  headline:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 4rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "0.005em"
  title:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.005em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.25
  code:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.4
    fontFeature: "\"tnum\" 1"
rounded:
  none: "0px"
  device: "1.6rem"
  pill: "9999px"
spacing:
  strip-gap: "4px"
  board-pad: "8px"
  strip-x: "16px"
  strip-y: "12px"
  gutter: "24px"
  section: "112px"
components:
  strip-int-giorno:
    backgroundColor: "{colors.strip-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
  strip-est-giorno:
    backgroundColor: "{colors.strip-yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
  strip-int-notte:
    backgroundColor: "{colors.strip-blue}"
    textColor: "{colors.strip-white}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
  strip-est-notte:
    backgroundColor: "{colors.strip-green}"
    textColor: "{colors.strip-white}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
  strip-soon-salmon:
    backgroundColor: "{colors.strip-salmon}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
  strip-soon-beige:
    backgroundColor: "{colors.strip-beige}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
  board-frame:
    backgroundColor: "{colors.paper-deep}"
    rounded: "{rounded.none}"
    padding: "{spacing.board-pad}"
  day-break:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "8px 16px"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  button-primary-display:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "14px 24px"
  button-primary-hover:
    backgroundColor: "{colors.strip-blue}"
    textColor: "{colors.paper}"
  button-on-ink:
    backgroundColor: "{colors.strip-yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 24px"
  doc-strip:
    backgroundColor: "{colors.strip-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "16px 20px"
  header-board:
    backgroundColor: "{colors.strip-white}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
  input-on-ink:
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "10px 12px"
---

# Design System: SmartSet

## Overview

**Creative North Star: "Il piano di lavorazione"**

Il sito è un tabellone da ufficio produzione. Ogni strumento è una striscia del piano di lavorazione (PDL), colorata con il codice che chi lavora sul set legge senza pensarci: INT o EST, GIORNO o NOTTE. Carta calda, inchiostro quasi nero, filetti da 1px, angoli vivi. La pagina non vende con card e gradienti: impagina, come una stripboard appesa al muro.

La densità è quella di un documento di lavoro: strisce strette impilate a 4px di distanza, tabelle d'intestazione con filetti, titoli enormi e compressi in maiuscolo. La profondità non esiste come ombra; esiste come telaio (il tabellone beige che contiene le strisce) e come movimento (la striscia che esce di qualche pixel dal telaio al passaggio). Le uniche immagini sono screenshot reali delle app dentro una cornice di telefono.

Il mondo è chiaro e professionale, mai cupo o cinematografico: la luce è quella di un ufficio di produzione, non di una sala buia.

**Key Characteristics:**
- Strisce colorate con la semantica INT/EST · GIORNO/NOTTE come unità di contenuto.
- Carta (#F4F1EA) come fondo, inchiostro (#1C1C1C) per testo, filetti e azioni.
- Big Shoulders Display maiuscolo per titoli e nomi; Geist per il testo; JetBrains Mono solo per codici e numeri.
- Angoli vivi e filetti da 1px ovunque, tranne la cornice del telefono.
- Nessuna ombra: la profondità è telaio, colore pieno e spostamento.
- Movimento meccanico e breve: le strisce entrano, le barre si stendono, i pannelli si aprono in posto.

## Colors

Una palette da cancelleria di produzione: carta e inchiostro neutri, più i sei colori di striscia che portano significato, non decorazione.

### Primary
- **Inchiostro di produzione** (ink): testo, filetti da 1px, bottoni primari, barra di fine giornata, fondo del footer. È il colore dell'azione: ogni bottone primario è inchiostro pieno su cui sta la carta.

### Secondary
- **Giallo EST · GIORNO** (strip-yellow): striscia degli esterni giorno; fuori dal tabellone è l'unico evidenziatore ammesso (selezione del testo, riquadro della missione in Chi siamo, bottone d'invio e focus dei campi sul fondo inchiostro).
- **Blu INT · NOTTE** (strip-blue): striscia degli interni notte; fuori dal tabellone è il colore del focus (outline 2px, offset 3px) e dell'hover sul bottone "Scarica".

### Tertiary
- **Verde EST · NOTTE** (strip-green): solo striscia degli esterni notte, testo bianco.
- **Bianco INT · GIORNO** (strip-white): striscia degli interni giorno, e superficie di ogni elemento "documento" (doc strip, header board, fasce di sezione a tutta larghezza).
- **Salmone attenuato** (strip-salmon) e **Beige attenuato** (strip-beige): strisce delle app "in arrivo". Sono volutamente spenti: dicono "non ancora" senza un'etichetta grafica. Il salmone fa anche da testo d'errore sul fondo inchiostro.
- **Rosso ciak** (cue): solo messaggi d'errore su carta o bianco. Mai decorativo.

### Neutral
- **Carta da ufficio** (paper): fondo di pagina, testo su inchiostro.
- **Carta di telaio** (paper-deep): fondo del tabellone che contiene le strisce; traccia della scrollbar.
- **Inchiostro tenue** (ink-soft): testo di paragrafo secondario, didascalie, descrizioni.

### Named Rules
**The Codice Scena Rule.** Il colore di una striscia è un codice, non un tema: bianco = INT·GIORNO, giallo = EST·GIORNO, blu = INT·NOTTE, verde = EST·NOTTE, salmone e beige = in arrivo. Un nuovo strumento prende il colore del suo codice, e il codice (`app.code`) è sempre scritto sulla striscia in mono.

**The Testo Pieno Rule.** Su giallo, bianco, salmone e beige il testo è inchiostro; su blu e verde è bianco. I filetti interni alle strisce usano il colore del testo al 25% (`currentColor`), così funzionano su ogni striscia senza varianti.

## Typography

**Display Font:** Big Shoulders Display (con Arial Narrow), self-hosted @fontsource, pesi 600/700/800
**Body Font:** Geist (con ui-sans-serif, system-ui), pesi 400/500/600
**Label/Mono Font:** JetBrains Mono (con ui-monospace), peso 500

**Character:** Il condensato maiuscolo dei titoli è il lettering dei cartelli e delle strisce del PDL; Geist è il testo di un modulo ben impaginato. Il mono è la colonna dei codici di un documento di produzione.

### Hierarchy
- **Display** (800, clamp(3.75rem, 9vw, 6rem), 0.84): solo H1 di pagina e titolo della scheda app. Righe spezzate a mano, interlinea sotto 1.
- **Headline** (800, clamp(2.5rem, 5vw, 4rem) fino a clamp(3rem, 7vw, 5.5rem) nel footer, 0.88–0.92): titoli di sezione.
- **Title** (700, 1.375rem su mobile, 2rem da 640px, 1): nomi delle strisce, titoli di blocco (text-3xl), testo della barra "Fine giorno", testo dei bottoni grandi (1.25rem).
- **Body** (400, 1.125rem, 1.625): paragrafi, max 42–62ch. Dentro le strisce aperte scende a 15px; liste funzioni a 14px.
- **Label** (500, 0.875rem): link di navigazione, bottoni piccoli, chiavi delle tabelle d'intestazione (13px).
- **Code** (500, 10–12px, cifre tabulari): numero di striscia (01, 02…), codice scena, formato del documento, conteggi.

### Named Rules
**The Maiuscolo Display Rule.** Ogni testo in Big Shoulders Display è maiuscolo (`.font-display` impone `text-transform: uppercase` e 0.005em di spaziatura). Il testo si scrive in tondo nel sorgente; il maiuscolo lo fa lo stile.

**The Mono Solo Codici Rule.** JetBrains Mono compare solo su codici scena, numeri di striscia, formati e conteggi. Mai su frasi, titoli o etichette di sezione.

## Layout

Contenitore massimo 1280px (max-w-7xl), gutter 16px su mobile e 24px da 640px; la Libreria documenti si stringe a 1024px (max-w-5xl). Le sezioni respirano verticalmente a 80px su mobile e 112px da 1024px; il primo schermo parte sotto la navbar fissa da 64px (pt 112–128px).

Primo schermo della Home: da 1024px una griglia 5fr / 7fr, a sinistra l'intestazione (sticky a 112px dall'alto), a destra il tabellone. Sotto 1024px il tabellone segue l'intestazione e compare il bottone "Apri gli strumenti" che ancora a `#apps`. Le sezioni successive usano una griglia a 12 colonne con il titolo su 4–6 colonne e il testo che parte dalla colonna 7 o 8.

Le strisce sono una griglia interna: numero (2.25rem, 2.75rem da 640px), nome e ruolo (flessibile), codice scena (solo da 640px; sotto va sotto il ruolo), chevron; il link "Apri" è una cella separata da un filetto. Da 640px il pannello aperto rientra di 4.25rem per allinearsi al nome. La navbar passa a menu a tutta larghezza sotto 768px.

**The Pila Stretta Rule.** Elementi in serie (strisce, documenti, "altri strumenti") stanno in pila verticale a 4px di distanza, ciascuno col proprio bordo da 1px. Mai griglie di card uguali.

## Elevation & Depth

Il sistema è piatto. Non c'è nessuna `box-shadow` nel codice. La profondità si legge da tre cose: il telaio (paper-deep con bordo inchiostro e 6–8px di padding attorno alle strisce), le fasce bianche a tutta larghezza delimitate da filetti sopra e sotto, e lo spostamento laterale di 6px della striscia al passaggio, come se la si sfilasse dal tabellone.

### Named Rules
**The Niente Ombre Rule.** Nessuna ombra, nessun blur di superficie, nessun gradiente. Se un elemento deve stare "sopra", si incornicia con un filetto da 1px o si mette su un fondo pieno diverso.

## Shapes

Angoli vivi (0px) su strisce, bottoni, campi, tabelle e telaio; filetti da 1px in inchiostro (o al 25% del colore del testo dentro le strisce, al 40% della carta sui campi del footer). Le sole curve sono figurative: la cornice del telefono (raggio 1.6rem, bordo inchiostro da 6px) e i pallini dello slider (pill). Il marchio è quattro rettangoli verticali nei colori INT·GIORNO, EST·GIORNO, INT·NOTTE, EST·NOTTE.

## Components

### Buttons
Rettangoli d'inchiostro pieno, decisi, senza raggio.
- **Shape:** angoli vivi (0px).
- **Primary:** inchiostro con testo carta. Versione piccola in Geist 500 14px (10px × 16px); versione grande in Display 700 1.25rem (14px × 24px) per l'azione principale di pagina.
- **Hover / Focus:** il bottone "Scarica" vira a blu INT·NOTTE (fondo e bordo); il focus di tutto il sito è un outline blu da 2px con offset 3px. Alla pressione ogni bottone scala a 0.97 in 160ms (ease-out-strong).
- **Su fondo inchiostro:** giallo EST·GIORNO con testo inchiostro, Display 700 1.25rem (12px × 24px).
- **Link testuali:** Geist 500 sottolineato con freccia SVG (ArrowRight / ArrowUpRight, lucide, 14–18px). "↗" indica un'app esterna in nuova scheda; "→" una pagina del sito.

### Inputs / Fields
- **Style:** esistono solo sul fondo inchiostro del footer: trasparenti, bordo da 1px in carta al 40%, angoli vivi, testo carta.
- **Focus:** il bordo diventa giallo EST·GIORNO, nessun outline aggiuntivo.
- **Error / Disabled:** errore in salmone su inchiostro, `aria-live`; durante l'invio i campi sono disabilitati e il bottone mostra uno spinner.

### Navigation
Barra fissa alta 64px su carta; il filetto inferiore inchiostro compare solo dopo 12px di scroll o a menu aperto. Marchio a strisce + "SmartSet" in Display 800. Link Geist 500 14px, sottolineatura spessa 2px con offset 6px all'hover. Sotto 768px il menu scende a tutta larghezza con voci in Display 700 1.875rem separate da filetti al 15%; entra in 220ms (opacità e 8px dall'alto).

### Striscia (Signature)
L'unità del sistema: una riga del piano di lavorazione. Fondo del suo colore-codice, bordo inchiostro da 1px. Contiene numero mono (01…), nome in Display 700, ruolo in Geist 13px, codice scena mono, chevron, e la cella "Apri ↗" separata da un filetto. Al passaggio si sposta di 6px a destra (200ms); aperta resta ferma. Si apre in posto come accordion (transizione di `grid-template-rows` da 0fr a 1fr, 300ms) e mostra descrizione, funzioni in due colonne tra filetti, bottone d'apertura e telefono con screenshot. Il pannello chiuso è `inert`. Le strisce "in arrivo" non hanno il link e dicono "In lavorazione, disponibile a breve" in Display.

### Tabellone (board frame)
Telaio paper-deep con bordo inchiostro e padding 6px (8px da 640px) che contiene le strisce in pila a 4px. È l'unico contenitore delle app nella Home.

### Barra di fine giornata (day-break)
Barra d'inchiostro piena tra le strisce online e quelle in arrivo: "Fine giorno 1" in Display 700 1.125rem a sinistra, conteggio in mono 11px a destra. Entra con wipe-in da sinistra (700ms, ease-in-out-strong), subito dopo l'ultima striscia.

### Cartellino d'intestazione (header board)
Tabella a definizioni su bianco con bordo inchiostro e filetti interni: chiave in Geist 500 13px su colonna fissa da 6.5rem separata da un filetto verticale, valore in Geist 14px. Ospita fatti verificabili, mai metriche inventate. Lo stesso schema a filetti (senza riquadro) regge l'elenco funzioni della scheda app.

### Striscia documento (doc strip)
Un modulo scaricabile come striscia bianca INT·GIORNO: nome in Display 700, formato in mono accanto, descrizione Geist 14px in ink-soft, bottone "Scarica" inchiostro a destra (sotto su mobile). Il PDF si genera al primo clic; stato di caricamento con spinner, errore in rosso ciak con `role="alert"`.

### Telefono con screenshot
Cornice di telefono (bordo inchiostro 6px, raggio 1.6rem, proporzione 640/1328) con gli screenshot reali impilati in dissolvenza (500ms, opacità e blur 3px). Scorrono ogni 3.2s; si fermano con reduced-motion, al passaggio del mouse, col focus dentro, a pannello chiuso e a pagina nascosta. Pallini pill sotto: attivo 24px, gli altri 6px al 30% del colore del testo.

### Movimento
- **strip-in:** le strisce entrano da 28px a sinistra con dissolvenza, 560ms ease-out-strong, sfalsate di 70ms partendo da 120ms.
- **wipe-in:** barra di fine giornata con `clip-path` da sinistra, 700ms ease-in-out-strong.
- **rise-in:** H1 e intestazione salgono di 14px, 640ms.
- **press:** scale 0.97 in 160ms.
- **Reduced motion:** strip-in, wipe-in e rise-in vengono annullate, lo scroll torna istantaneo e gli screenshot non scorrono da soli.

## Do's and Don'ts

### Do:
- **Do** dare a ogni nuovo strumento una striscia nel colore del suo codice scena e scrivere il codice in mono sulla striscia.
- **Do** impilare gli elementi in serie a 4px con bordo inchiostro da 1px, angoli vivi.
- **Do** usare Big Shoulders Display (sempre maiuscolo) per titoli, nomi di striscia e bottoni grandi; Geist per tutto il resto.
- **Do** mostrare le app con screenshot reali nella cornice del telefono.
- **Do** usare inchiostro pieno per l'azione primaria e giallo EST·GIORNO solo come evidenziatore o azione su fondo inchiostro.
- **Do** tenere le curve fuori dal sistema, salvo cornice del telefono e pallini.

### Don't:
- **Don't** usare ombre, gradienti o blur di superficie.
- **Don't** usare JetBrains Mono per frasi, titoli o etichette di sezione.
- **Don't** usare il colore di una striscia fuori dal suo significato (per esempio il verde EST·NOTTE come accento generico).
- **Don't** costruire griglie di card uguali o hero SaaS: gli strumenti stanno nel tabellone.
- **Don't** virare verso un look cupo o da sala buia: il fondo resta carta.
- **Don't** mettere etichette sopratitolo (kicker) sopra i titoli: il codice scena sulla striscia è l'unica etichetta.
