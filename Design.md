# Design.md: Nerdiction.de Designsystem

Dieses Dokument definiert Farben, Typografie, Abstände, Raster, Komponenten, Icons, Tonalität und Interaktionsmuster. Es ist die verbindliche Referenz für alle Design- und Code-Entscheidungen im Projekt.

---

## 1. Farb-Tokens (OKLCH)

### Light Mode (`:root`)

```css
--background: oklch(0.975 0.003 85);        /* Warm Paper */
--foreground: oklch(0.185 0.006 90);        /* Near Black */
--card: oklch(1 0 0);                       /* Pure White */
--card-foreground: oklch(0.185 0.006 90);
--popover: oklch(1 0 0);
--popover-foreground: oklch(0.185 0.006 90);
--primary: oklch(0.48 0.22 12);             /* Crimson — WCAG AA konform auf Background */
--primary-foreground: oklch(0.985 0 0);
--secondary: oklch(0.95 0.004 85);
--secondary-foreground: oklch(0.25 0.01 90);
--muted: oklch(0.952 0.003 85);
--muted-foreground: oklch(0.47 0.01 90);
--accent: oklch(0.935 0.008 85);
--accent-foreground: oklch(0.2 0.01 90);
--destructive: oklch(0.55 0.22 27);
--destructive-foreground: oklch(0.985 0 0);
--border: oklch(0.9 0.006 85);
--input: oklch(0.915 0.005 85);
--ring: oklch(0.48 0.22 12);                /* = Primary */
--success: oklch(0.55 0.12 150);
--success-foreground: oklch(0.985 0 0);
--warning: oklch(0.62 0.13 80);
--warning-foreground: oklch(0.985 0 0);
```

### Dark Mode (`.dark`)

```css
--background: oklch(0.14 0.004 90);
--foreground: oklch(0.96 0.004 90);
--card: oklch(0.18 0.005 90);
--card-foreground: oklch(0.96 0.004 90);
--popover: oklch(0.18 0.005 90);
--popover-foreground: oklch(0.96 0.004 90);
--primary: oklch(0.7 0.18 15);
--primary-foreground: oklch(0.13 0.005 90);
--secondary: oklch(0.22 0.006 90);
--secondary-foreground: oklch(0.96 0.004 90);
--muted: oklch(0.2 0.006 90);
--muted-foreground: oklch(0.68 0.008 90);
--accent: oklch(0.24 0.008 90);
--accent-foreground: oklch(0.96 0.004 90);
--destructive: oklch(0.62 0.2 25);
--destructive-foreground: oklch(0.13 0.005 90);
--border: oklch(0.26 0.008 90);
--input: oklch(0.24 0.008 90);
--ring: oklch(0.7 0.18 15);
--success: oklch(0.72 0.14 150);
--success-foreground: oklch(0.13 0.005 90);
--warning: oklch(0.75 0.13 85);
--warning-foreground: oklch(0.13 0.005 90);
```

### Chart / Kategorie-Farben

```css
--chart-1: oklch(0.55 0.2 12);    /* Hardware / Primary */
--chart-2: oklch(0.6 0.15 200);   /* Filme */
--chart-3: oklch(0.5 0.12 140);   /* Games */
--chart-4: oklch(0.6 0.15 45);    /* Score mittig */
--chart-5: oklch(0.55 0.15 300);  /* Serien */
```

**Regel**: Keine hardcoded Hex-, RGB- oder HSL-Werte in Komponenten. Ausnahmslos `var(--token-name)` verwenden.

---

## 2. Typografie

| Zweck | Font | Variable | Gewicht | Größe (Clamp) |
|-------|------|----------|---------|---------------|
| UI-Sans (Body, UI, Navigation) | Public Sans | `--font-public-sans` | 400/500/600 | `1rem` Basis |
| Serif (Headlines, Editorial) | Libre Bodoni | `--font-libre-bodoni` | 600 | `clamp(1.875rem, 3.5vw, 3rem)` für Section-Titel |
| Mono (Code, Tabellarisch) | System UI Mono | `--font-mono` | 400/500 | `0.875rem` |

### Text-Styles (Utility-Klassen)

```css
.kicker {                    /* 0.875rem, 500, tracking-normal */
  font-size: 0.875rem; font-weight: 500; letter-spacing: 0; text-transform: none;
}
.prose-serif-headings h1 bis h6 { font-family: var(--font-libre-bodoni); }
.text-balance { text-wrap: balance; }
```

**Regel**: Keine `text-xl`, `text-2xl` usw. in Komponenten ohne Eintrag in diesem Dokument. Clamp-Werte für Responsivität nutzen.

---

## 3. Abstände & Raster

### Spacing Scale (rem)

| Token | Wert | Nutzung |
|-------|------|---------|
| `--space-1` | 0.25rem | Icon-Gaps, enge Inline-Abstände |
| `--space-2` | 0.5rem | Button-Padding-Y, Chip-Gaps |
| `--space-3` | 0.75rem | Card-Padding (mobile), Form-Gaps |
| `--space-4` | 1rem | Standard Container-Padding, Section-Gap |
| `--space-5` | 1.25rem | Card-Padding (desktop) |
| `--space-6` | 1.5rem | Section-Gap (md), Grid-Gap |
| `--space-8` | 2rem | Section-Gap (lg), Hero-Padding |
| `--space-10` | 2.5rem | Hero-Padding (lg) |
| `--space-12` | 3rem | Section-Padding (xl) |
| `--space-16` | 4rem | Hero-Padding (xl) |

### Container

```css
.container { max-width: 80rem (1280px); margin-inline: auto; padding-inline: 1rem (mobile) / 1.5rem (md) / 2rem (lg) / 3rem (xl); }
```

### Grid-System (Magazine)

```css
.magazine-grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 1.5rem; }
@media (max-width: 1023px) { .magazine-grid { grid-template-columns: repeat(6, 1fr); } }
@media (max-width: 639px) { .magazine-grid { grid-template-columns: 1fr; } }
```

---

## 4. Border Radius

| Token | Wert | Nutzung |
|-------|------|---------|
| `--radius-sm` | `calc(var(--radius) - 4px)` = 0.125rem | Chips, Badges, kleine Buttons |
| `--radius-md` | `calc(var(--radius) - 2px)` = 0.25rem | Inputs, Selects, Cards (mobile) |
| `--radius` / `--radius-lg` | `0.375rem` | Standard Cards, Buttons (lg), Modals |
| `--radius-xl` | `calc(var(--radius) + 4px)` = 0.75rem | Featured Cards, Newsletter-Section |
| `--radius-2xl` | `calc(var(--radius) + 8px)` = 1.125rem | Hero-Cards, große Editorials |
| `--radius-full` | `9999px` | Pills, Avatar, Score-Ringe |

---

## 5. Schatten & Elevation

Keine willkürlichen `shadow-*` Utilities. Stattdessen definierte Stufen:

| Stufe | CSS | Nutzung |
|-------|-----|---------|
| `--shadow-xs` | `0 1px 2px -1px rgb(0 0 0 / 0.05)` | Outline-Buttons, subtile Erhöhung |
| `--shadow-sm` | `0 1px 3px -1px rgb(0 0 0 / 0.08), 0 1px 2px -1px rgb(0 0 0 / 0.04)` | Cards (Default) |
| `--shadow-md` | `0 4px 12px -4px rgb(0 0 0 / 0.1), 0 2px 6px -2px rgb(0 0 0 / 0.05)` | Cards (Hover), Dropdowns |
| `--shadow-lg` | `0 20px 50px -20px color-mix(in oklab, var(--primary) 30%, transparent), 0 0 0 1px color-mix(in oklab, var(--primary) 30%, transparent)` | Featured Cards (Hover), Spotlight |
| `--shadow-xl` | `0 24px 70px -20px color-mix(in oklab, var(--primary) 45%, transparent)` | Hero-Featured, Modal-Overlay |

**Regel**: `box-shadow` nur via definierten Tokens. Keine `shadow-lg` etc. aus Tailwind direkt.

---

## 6. Animation & Motion

### Durations

```css
--dur-micro: 120ms;   /* Micro-Interactions (Hover, Focus) */
--dur-short: 200ms;   /* Standard Transitions */
--dur-medium: 350ms;  /* Card Hover, Panel Open */
--dur-long: 500ms;    /* Page Transitions, Reveal */
```

### Easing

```css
--ease-standard: cubic-bezier(0.16, 1, 0.3, 1);   /* Default, Reveal */
--ease-snappy: cubic-bezier(0.4, 0, 0.2, 1);      /* UI-Response (Tabs, Select) */
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1); /* Playful (Score-Ring, Badge) */
```

### Reduced Motion (Pflicht)

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  .reveal { opacity: 1 !important; transform: none !important; transition: none !important; }
}
```

**Regel**: Jede Animation und jeder Übergang muss `prefers-reduced-motion` respektieren. JS-getriggerte Animationen prüfen `window.matchMedia('(prefers-reduced-motion: reduce)').matches` vor Start.

### Erlaubte Animationen (Funktional)

- **Scroll-Reveal** (`.reveal` + IntersectionObserver): Progressive Enhancement
- **Score-Ring** (Conic-Gradient Fill): Einmalig beim In-View
- **Shimmer/Skeleton**: Loading-State
- **Border-Rotate** (`.gradient-border`): Nur auf Primary-CTAs, deaktivierbar
- **Hover-Transforms** (translateY, scale): Karten, Buttons
- **Ken-Burns** (Hero-Bilder): Nur `@media (prefers-reduced-motion: no-preference)`

### Verboten

- Endlose `aurora`/`blob`/`float` Animationen ohne Nutzer-Nutzen
- Autoplay-Video/GIF ohne Pause-Steuerung
- Animationen auf `body`, `html`, Layout-Container

---

## 7. Komponenten-Katalog

### 7.1 Buttons (shadcn/ui Basis + Varianten)

| Variante | Klasse | Nutzung |
|----------|--------|---------|
| Primary | `bg-primary text-primary-foreground hover:bg-primary/90` | Haupt-CTA (max. 1 pro View) |
| Secondary | `bg-secondary text-secondary-foreground hover:bg-secondary/80` | Sekundäre Aktionen |
| Outline | `border bg-background hover:bg-accent` | Tertiary, Filter-Reset |
| Ghost | `hover:bg-accent` | Toolbar, Header-Actions |
| Destructive | `bg-destructive text-white hover:bg-destructive/90` | Löschen, Abmelden |
| Link | `text-primary underline-offset-4 hover:underline` | Inline-Links, "Alle anzeigen" |

**Größen**: `sm` (h-8), `default` (h-9), `lg` (h-10), `icon` (size-9), `icon-sm` (size-8), `icon-lg` (size-10)

**Focus-Visible (Pflicht)**: `focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]`

### 7.2 Review Card (Einheitliche Komponente)

**Props-Varianten**:
```tsx
type ReviewCardVariant = 'grid' | 'featured' | 'compact' | 'preview' | 'editorial-pick';
```

- **Grid** (Default): 16:9 Bild, Titel, Score-Pill, Kategorie, Meta (für Listen: 3/2/1 Spalten)
- **Featured**: Größeres Bild, prominenter Score-Ring, Lede-Text (Hero/Top-Pick)
- **Compact**: Nur Titel + Score + Kategorie (Sidebar, Related)
- **Preview**: Mit Rank-Index, Score-Ring animiert ("Top bewertet" Sektion)
- **Editorial-Pick**: Nummeriert, horizontales Layout ("Redaktionstipps")

**Shared Styles**:
```css
.review-card {
  contain: layout style;
  transition: transform 0.45s var(--ease-standard), box-shadow 0.45s var(--ease-standard), border-color 0.4s ease;
}
.review-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  border-color: color-mix(in oklab, var(--cat, var(--primary)) 40%, transparent);
}
.review-card-image img { transition: transform 0.8s var(--ease-standard); }
.review-card:hover .review-card-image img { transform: scale(1.05); }
```

**Accessibility**:
- `aria-label` mit Titel + Score
- Kategorie-Badge: `aria-hidden="true"` (Info redundant im Label)
- Score-Ring: `role="img" aria-label="Wertung: 84 von 100"`
- Focus-Visible auf ganzer Card (Link)

### 7.3 Filter Bar (Einheitlich für alle Seiten)

**Varianten**:
- **Chips** (Kategorien): `magazine-filter-btn` / `CategoryChips`: horizontal scrollbar auf Mobile
- **Selects** (Sortierung, Zeitraum, Score-Range): Native `<select>` mit Label
- **Search Input**: Mit `Search` Icon, Clear-Button, `aria-label` + sichtbares Label (sr-only)

**Shared Pattern**:
```tsx
<FilterBar
  categories={{ all: 120, game: 45, movie: 30, series: 25, hardware: 20 }}
  sortOptions={[{ value: 'date-desc', label: 'Neueste' }, ...]}
  dateFilters={[{ value: 'all', label: 'Gesamter Zeitraum' }, ...]}
  scoreRange={{ min: 0, max: 100 }}
  onChange={handleFilterChange}
/>
```

### 7.4 Pagination (Einheitlich)

```tsx
<Pagination
  currentPage={page}
  totalPages={totalPages}
  totalItems={total}
  baseUrl="/reviews"
  preserveParams={{ category, sort, query }}
  showFirstLast={true}
  maxVisiblePages={5}
/>
```

- Prev/Next + nummerierte Seiten + First/Last
- `aria-label="Seitennavigation"`, `aria-current="page"` auf aktiver Seite
- Touch-Target ≥ 44×44px

### 7.5 Score Display

| Komponente | Nutzung |
|------------|---------|
| `ScoreBlock` | Sidebar, Detail: Zahl + Verdict-Text |
| `ScoreRing` | Preview, Featured: Animierter Conic-Ring |
| `ScorePill` | Grid-Card: Kompakt: `84` + Kategorie-Farbe |
| `ScoreDistribution` | Reviews-Index: Histogramm |

### 7.6 Form Elements

- **Input/Select/Textarea**: shadcn/ui Basis, `h-9`, `rounded-sm`, `border-input`, `focus-visible:ring-2`
- **Label**: Immer sichtbar (`<label for>`), nicht nur `aria-label`/`placeholder`
- **Error**: `aria-invalid="true"`, `aria-describedby="error-id"`, Fehlermeldung rot (`--destructive`) + Icon
- **Success**: `aria-live="polite"`, `--success` Farbe
- **Autocomplete**: Pflicht (`email`, `search`, `off` etc.)

### 7.7 Navigation

- **Header**: Sticky, Scroll-Progress-Hairline, Glassmorphism bei Scroll
- **Mobile Drawer**: `role="dialog" aria-modal="true"`, Focus-Trap, Escape schließt
- **Mobile Bottom Nav**: 5 Items, `aria-label="Mobile Hauptnavigation"`, Safe-Area-Inset
- **Skip-Link**: Erstes fokussierbares Element, `href="#main-content"`, `scroll-margin-top: var(--header-height)` auf `main`

### 7.8 Footer

- Grid: Brand + Newsletter (2fr) + 4× Navigation (1fr)
- Social Links: 44×44px Touch-Target, `rel="noopener noreferrer"` bei extern
- Copyright + Year dynamisch

---

## 8. Layout-Struktur (App Router)

```html
<html lang="de">
  <body>
    <a href="#main-content" class="skip-link">Zum Inhalt springen</a>
    <header class="site-header" role="banner">…</header>
    <main id="main-content" class="container …" role="main">
      {children}
    </main>
    <footer class="magazine-footer" role="contentinfo">…</footer>
    <div id="to-top" class="to-top" role="button" aria-label="Nach oben">…</div>
  </body>
</html>
```

- `main` hat `scroll-margin-top: 6rem` (Header-Höhe + Puffer) für Skip-Link & Anchor-Links
- Admin-Routes (`/admin/*`) erhalten clean Shell ohne Marketing-Chrome

---

## 9. Editorial / Content Patterns

### Section Header

```html
<header class="magazine-section-header">
  <div>
    <span class="magazine-kicker">Kicker</span>
    <h2 class="magazine-section-title">Titel</h2>
    <p class="magazine-section-desc">Beschreibung</p>
  </div>
  <Link class="magazine-section-link">Alle anzeigen →</Link>
</header>
```

### Hero (Home)

- Badge "Editorial" + Kicker-Line
- H1: `magazine-hero-title` (Serif, Clamp 2.5 bis 4.5rem)
- Lede: `magazine-hero-lede` (max 52ch)
- Primary CTA (Button lg) + Secondary Link
- Stats: `magazine-hero-stats` (3 bis 4 Items, Serif Values)
- Featured Review Card rechts (Desktop) / unten (Mobile)

### Methodology

- Nummerierte Steps (01, 02, 03) mit `magazine-method-number`
- Icons optional, Text führend

### Newsletter

- Card mit radialem BG-Gradient (Primary/Chart-2)
- Input + Button inline (Mobile: stacked)
- Success-State mit Bestätigungs-Link (Copy + Klick)

---

## 10. Anti-Patterns (Verboten)

| Pattern | Grund | Alternative |
|---------|-------|-------------|
| Violett-blaue Verläufe, Glassmorphism-Overuse, Neon-Glows | Generische KI-Ästhetik | Warm Paper, Crimson Primary, Editorial Typography |
| Emojis als Icons | Unprofessionell, inkonsistent | Lucide Icons (Outline, 1.5px Stroke) |
| Karten in Karten, überall `rounded-xl` + `shadow-lg` | Visueller Lärm | Flache Hierarchie, `contain`, subtile Border |
| "Icon + Überschrift + Satz" Dreier-Raster | Template-Look | Inhaltliche Gruppierung, asymmetrische Grids |
| Hero mit Buzzword-H1 + 2 identischen Buttons | Leere Marketing-Phrase | Konkreter Nutzen, 1 Primär-CTA |
| Lorem ipsum, "nahtlos", "revolutionär", "entfessle", "umfassend", "beleuchten", "spannend" | AI-Slop | Echter Content, präzise Microcopy |
| Fake-Statistiken, erfundene Testimonials | Vertrauensbruch | Echte Daten oder "Noch keine Daten" |
| Animationen ohne Funktion | Ablenkung, Performance | Nur funktionale Motion (Reveal, Loading, Feedback) |
| Dark Patterns (Schein-Dringlichkeit, verwirrende Opt-outs) | Ethisch, rechtlich riskant | Transparente UX, klare Beschriftung |

---

## 11. Barrierefreiheits-Checkliste (Pflicht bei jedem Output)

- [ ] **Kontrast**: Text ≥ 4.5:1 (Large Text ≥ 3:1), UI-Elemente ≥ 3:1
- [ ] **Farbe nicht allein**: Information nie nur über Farbe (Icons, Patterns, Text)
- [ ] **Semantisches HTML**: Landmarks (`header`, `main`, `footer`, `nav`, `aside`), Heading-Hierarchie (h1→h2→h3), Listen (`ul`/`ol`), Buttons/Links nativ
- [ ] **ARIA nur wenn nötig**: Kein `role="button"` auf `<button>`, kein `aria-label` wo sichtbares Label existiert
- [ ] **Tastatur**: Alles erreichbar, logische Tab-Reihenfolge, sichtbarer Focus-Ring (≥ 3:1), keine Traps, Skip-Link
- [ ] **Formulare**: Sichtbare Labels (`<label for>`), `autocomplete`, Fehlermeldungen mit Korrekturhinweis, `aria-invalid` + `aria-describedby`
- [ ] **Bilder**: Informative → `alt="Beschreibung"`, Dekorative → `alt=""` + `aria-hidden="true"`
- [ ] **Medien**: Untertitel/Transkript, kein Autoplay, Pause-Steuerung
- [ ] **Touch-Targets**: ≥ 24×24px (WCAG 2.2), auf Touch ≥ 44×44px empfohlen
- [ ] **Zoom/Reflow**: 200% Zoom, 320px Breite ohne horizontalen Scroll, relative Einheiten (rem)
- [ ] **Reduced Motion**: `prefers-reduced-motion` respektiert, keine Blitze (>3Hz), Animationen pausierbar
- [ ] **Sprache**: `lang="de"`, einfache Sprache, Abkürzungen erklärt (`<abbr title="…">`)
- [ ] **Dynamisch**: `aria-live="polite"` für Status, Focus-Management bei Dialog/Routenwechsel

**Hinweis**: Manuelle Tests mit Screenreader (NVDA/VoiceOver) und reiner Tastatur bleiben Pflicht. Automatisierte Tests decken nicht alles ab.

---

## 12. Microcopy-Regeln (Humanizer / Deutsch)

- **Aktiv, konkret, Nutzer-Sprache**: "Tests lesen" statt "Zu den Reviews navigieren".
- **Sie-Form** (Standard), außer Community-Bereiche (Du): konsistent pro Bereich.
- **Keine AI-Tells**: Keine "nicht X, sondern Y"-Konstruktionen, keine Ein-Satz-Pointe am Absatzende, keine Dreierketten als Rhythmus, keine Gedankenstriche als Allzweck-Verbinder, keine Floskeln ("nahtlos", "umfassend", "beleuchten", "spannend").
- **Umlaute korrekt**: "Bestätigen", "Über", "Führen", "Ändern": nie "Bestaetigen", "Ueber", "Fuehren".
- **Zahlen**: `tabular-nums` für Scores, Preise, Daten.
- **Datum**: `dd. MMMM yyyy` (z. B. "15. Januar 2026").
- **Fehlermeldungen**: "E-Mail-Adresse ungültig. Bitte prüfen Sie die Eingabe." (Nicht: "Invalid email").

---

## 13. Annahmen & Offene Punkte

| Thema | Annahme | Klärung nötig? |
|-------|---------|----------------|
| Admin-Design | Clean Shell, kein Magazine-Chrome | Nein |
| Streaming-Tools | Eigenes Sub-Design erlaubt? | Ja: separat dokumentieren |
| Forum | Magazine-Style oder klassisch? | Magazine-Style (Filter-Tabs, Cards) |
| E2E-Tests | `e2e.config.ts` existiert, aber keine Tests | Setup bei Bedarf |
| i18n (EN) | `?lang=en` Param, Content via `_en` Feldern | Nur Reviews/News, UI bleibt DE |

---

## 14. Version & Changelog

| Version | Datum | Änderungen |
|---------|-------|------------|
| 1.0.0 | 2026-12-08 | Initiale Erstellung basierend auf `globals.css` + Codebase-Analyse. Primary-Light-Kontrast korrigiert (0.55→0.48). Hardcoded Colors verboten. Filter/Card/Pagination vereinheitlicht. |
| 1.1.0 | 2026-12-13 | Prosa nach antislop/humanizer geglättet: keine Em-Dashes, keine „nicht X sondern Y"-Konstruktionen, keine Ein-Satz-Closer, keine Floskeln, kein Staging, kein actorless Passiv. Anti-Patterns präzisiert. |

---

> **Nutzung**: Vor jeder Design- oder Code-Änderung Design.md lesen. Fehlende Tokens/Patterns hier eintragen, nicht in Komponenten improvisieren.
