# Roadmap: Nerdiction.de – Next Level (Features, UI, UX)

Basierend auf dem aktuellen Stand (sehr feature-reich, technisch modernes Review-Portal) hier eine priorisierte, umsetzbare Roadmap.

---

## 1. Executive Summary & Level-Up-Vision

**Aktueller Stand:** Nerdiction.de ist ein **funktional vollständiges, technisch modernes Review-Portal** mit starker Community-Ausrichtung (Follows, Collections, Q&A, Reactions, Series). Tech-Stack ist State-of-the-Art (Next.js 16, React 19, Prisma, Tailwind 4). CI/CD, Testing, Accessibility-Grundlage, Lighthouse-Budgets sind vorhanden.

**Zielbild („Nächstes Level“):** Vom **Feature-Complete** zum **User-Love-Produkt**.
- **Conversion & Retention** steigen messbar (Newsletter, Follows, Return-Visits).
- **Content-Erstellung** (Redaktion + Community) wird **effizienter & qualitativ höher**.
- **Differenzierung** gegenüber Wettbewerbern (GameStar, PCGamesHardware, 4Players, YouTube-Kanäle) durch **kuratierte Tiefe, Vertrauen & UX-Geschwindigkeit**.
- **Monetarisierung** (Affiliate, Sponsored, Kooperationen) skaliert ohne UX-Kompromisse.

**3 strategische Stoßrichtungen:**
1. **Content-to-Value beschleunigen** – Nutzer finden *schneller* die für sie relevante Kaufentscheidung.
2. **Vertrauen & Authority sichtbar machen** – Redaktionelle Qualität, Transparenz, Community-Signale prominent.
3. **Redaktionelle Effizienz & Skalierung** – KI/Automatisierung dort, wo sie Qualität hebt (nicht ersetzt).

---

## 2. Ist-Analyse

### Features – Stärken & Lücken

| Bereich | Stärken | Lücken / Potenziale |
|---------|---------|---------------------|
| **Reviews** | Templates, Series, Comparison, PDF, Specs, Pros/Cons, Q&A, Reactions | Kein **„Quick Verdict“** für Mobile (TL;DR), keine **Video-Integration** (YouTube/Twitch Embeds im Review), keine **Preis-History-Alerts** pro Review |
| **Community** | Follows, Collections, Q&A, Reactions, Notifications (Digest, Push, Mutes) | Kein **Reputation/Trust-Score** für Nutzer, keine **Guides/Wiki-Integration** in Reviews, **Forum** wirkt separat |
| **Discovery** | Advanced Search, Category Subscriptions, Personalized Recs, Series | **Kein „Für dich“-Feed auf Startseite** (nur Recs-Cards), keine **Smart-Listen** (z. B. „Beste RPGs 2024 < 50€“), **Filter-UI** auf Mobile schwach |
| **Content-Pipeline** | 5-Phasen-Pipeline, KI-Generierung, QA, SEO, Rich Content | **Kein Redaktions-Workflow** (Review → Lektorat → Freigabe), **kein Content-Kalender**, **keine Multi-Language-Pipeline** (EN/DE) |
| **Monetarisierung** | Affiliate Links, Deals Widget, Price History, Kooperationen-Seite | **Kein A/B-Testing** für Affiliate-Platzierungen, **kein Consent-Management** (TCF 2.2), **keine Sponsored-Content-Label-Automation** |

### UI – Visuelle Hierarchie, Design System, A11y

| Aspekt | Status | Handlungsbedarf |
|--------|--------|-----------------|
| **Design System** | shadcn/ui (New York), CSS-Variablen, Dark Mode, Public Sans / Libre Bodoni | **Token-Dokumentation** fehlt (Design.md), **Komponenten-Inventar** unvollständig, **Spacing/Type-Scale** nicht systematisch genutzt |
| **Informationsdichte** | Desktop: gut, Mobile: teils überladen (Review-Detail, Vergleich) | **Mobile-First Refactor** für Review-Detail, Vergleich, Serien-Detail – **Progressive Disclosure** |
| **States** | Loading/Error/Empty Skeletons für einige Seiten | **Nicht konsistent** (z. B. Suche, Serien-Bearbeiten, Admin-Pages fehlen States) |
| **Accessibility** | axe-core E2E/Unit, NotificationCard fix, WCAG 2.1 AA Ziel | **Kein automatisierter A11y-Gate in CI**, **Fokus-Management** in Modals/Tabs/Drawers unvollständig, **Contrast-Check** nur manuell |
| **Performance** | Lighthouse CI (Desktop/Mobile Budgets), `unstable_cache` | **Keine RUM-Metriken** (Core Web Vitals in Prod), **Bundle-Analyse** fehlt, **Image-Optimierung** (next/image) nicht durchgängig |

### UX – Onboarding, Workflows, Cognitive Load

| Workflow | Status | Reibungspunkte |
|----------|--------|----------------|
| **Erstbesuch → Newsletter/Follow** | Cookie-Banner, Newsletter-Page, Category-Subscription-Page | **Kein guided Onboarding** („Wähle 3 Kategorien → erhalte passende Reviews“), **Value Prop** nicht sofort klar |
| **Review lesen → Kaufentscheidung** | Pros/Cons, Score, Specs, Comparison, Deals, PDF | **TL;DR fehlt**, **Vertrauenssignale** (Redakteur, Testdauer, Equipment) versteckt, **Affiliate-Links** nicht kontextualisiert |
| **Review erstellen (Admin)** | Templates, Multi-Agent-Pipeline, QA, Rich Content | **Kein kollaborativer Editor**, **keine Versionierung**, **Media-Upload** umständlich, **SEO-Check** erst spät |
| **Community-Interaktion** | Q&A, Reactions, Follows, Notifications | **Notification-Center** überladen, **keine Batch-Actions** (alle als gelesen), **Push-Opt-in** Timing suboptimal |
| **Suche & Discovery** | Advanced Filters, URL-shareable, Highlighting | **Mobile Filter-Drawer** schwer bedienbar, **Empty States** generisch, **keine „Keine Ergebnisse → Alternativen“** |

---

## 3. Detaillierte Maßnahmen nach Dimension

### A. Features – Quick Wins vs. Big Bets

| # | Maßnahme | Impact | Effort | Kategorie | Beschreibung |
|---|----------|--------|--------|-----------|--------------|
| F1 | **Quick Verdict / TL;DR Card** (Mobile-first) | Hoch | Niedrig | Quick Win | Oben im Review: 3 Bullet Points (Pro/Contra/Fazit) + Score + CTA. Reduziert Scroll-Tiefe bis Decision. |
| F2 | **Smart Lists / Curated Hubs** (z. B. „Beste GPUs 2024“, „Cozy Games < 20h“) | Hoch | Mittel | Quick Win | Automatisch generiert aus Reviews + Tags + Score + Release-Date. Redaktionell kuratierbar. SEO-Landingpages. |
| F3 | **Price Drop Alerts** pro Review/Produkt | Hoch | Mittel | Core | Nutzer abonniert Alert → E-Mail/Push bei Preisunterschreitung. Nutzt bestehende PriceHistory/Deals. |
| F4 | **Redaktions-Workflow (Draft → Review → Publish)** | Hoch | Hoch | Big Bet | Prisma: `Review.status` (draft, in_review, approved, published), Assignments, Comments, Version History. Notifications an Redakteure. |
| F5 | **Video-Integration in Reviews** (YouTube/Twitch Embeds, Chapters) | Mittel | Mittel | Core | `Review.videoChapters` existiert → UI für Timestamp-Navigation, Cover-Thumbnail, „Jetzt ansehen“ CTA. |
| F6 | **Trust/Reputation Score für Nutzer** | Mittel | Hoch | Differenzierung | Basierend auf: Review-Qualität (Helpful Votes), Q&A-Accepted, Follower, Account-Alter. Sichtbar auf Profil & Kommentaren. |
| F7 | **Multi-Language Pipeline (EN/DE)** | Mittel | Hoch | Skalierung | `content_en`, `title_en` Felder existieren → Pipeline-Erweiterung für Übersetzung + lokales SEO. |
| F8 | **A/B-Test Framework für Affiliate/CTA-Platzierungen** | Hoch | Mittel | Monetarisierung | Server-seitige Varianten (Button-Text, Position, Design), Messung: Click-Through, Conversion (Post-Click via Affiliate-Netzwerk). |
| F9 | **Consent Management (TCF 2.2 / Google Consent Mode v2)** | Hoch (Legal) | Mittel | Compliance | Ersetzt eigene Cookie-Lösung. Erforderlich für Google Ads/Analytics, Affiliate-Tracking. |
| F10 | **Sponsored Content Label Automation** | Mittel | Niedrig | Compliance/Trust | Template-Feld `sponsored: true` → automatisches Label (Schema.org `sponsoredContent`), Disclaimer im Content, Meta-Robots `noindex` optional. |

---

### B. UI – Design System, States, Accessibility, Performance

| # | Maßnahme | Impact | Effort | Kategorie |
|---|----------|--------|--------|-----------|
| U1 | **Design Tokens dokumentieren & Figma Sync** (Design.md + Storybook) | Hoch | Mittel | Foundation | Colors, Spacing, Type, Radius, Shadows, Motion als Single Source of Truth. Storybook für alle shadcn+Custom Components. |
| U2 | **Mobile-First Refactor: Review-Detail, Vergleich, Serien** | Hoch | Hoch | Core | Progressive Disclosure: Accordion für Specs/Pros-Cons/Q&A, Sticky TL;DR, Bottom-Sheet für Filter/Share. Touch-Targets ≥ 48px. |
| U3 | **Vollständige State-Abdeckung** (Empty, Loading, Error, Partial) | Mittel | Mittel | Polish | Für **alle** Pages/Components: `LoadingSkeleton`, `EmptyState` (mit Action-CTA), `ErrorBoundary` (mit Retry), `PartialData` (z. B. Deals fehlend). |
| U4 | **A11y-Gate in CI** (axe-core + Lighthouse A11y Score ≥ 95) | Hoch | Niedrig | Compliance | `npm run a11y` → failing CI bei Regressionen. Fokus-Management für alle Modals/Drawers/Tabs testen. |
| U5 | **Contrast & Motion Tokens** (Reduced Motion Support) | Mittel | Niedrig | A11y | `--motion-duration`, `--motion-easing` Tokens. `@media (prefers-reduced-motion)` → Animationen deaktivieren. |
| U6 | **Bundle-Analyse & Code-Splitting Audit** | Mittel | Mittel | Perf | `@next/bundle-analyzer` in CI, Heavy Components (Charts, Editor, Comparison) → Dynamic Import + `loading.tsx`. |
| U7 | **Image-Optimierung durchgängig** (next/image, AVIF, WebP, Blur Placeholder) | Hoch | Mittel | Perf | Alle `<img>` → `<Image />` (außer Embed-Script). `sizes` pro Breakpoint. `priority` für Hero/Largest Contentful Paint. |
| U8 | **RUM / Core Web Vitals Monitoring** (Vercel Speed Insights / Sentry / custom) | Hoch | Niedrig | Observability | Real-User Metrics für LCP, INP, CLS. Alerts bei Regression. |
| U9 | **Dark Mode Polish** (Semantic Tokens, keine Hardcoded Colors) | Mittel | Niedrig | Polish | Audit aller Komponenten auf `bg-background`, `text-foreground`, `border-border` etc. Keine `gray-900`/`white` Hardcodes. |

---

### C. UX – Journeys, Micro-Interactions, Personalisierung

| # | Maßnahme | Impact | Effort | Kategorie |
|---|----------|--------|--------|-----------|
| X1 | **Guided Onboarding Flow** (Erstbesuch → Kategorien → Newsletter) | Hoch | Mittel | Activation | Modal/Slideover nach 10s/2 Pages: „Wähle 3 Lieblingskategorien → wir kuratieren deinen Feed“. Direkter API-Call zu Category Subscriptions. |
| X2 | **„Für dich“-Feed auf Startseite** (personalisiert, nicht nur Recs-Cards) | Hoch | Mittel | Retention | Kombiniert: Category Subs + Follows + Reading History + Trending. Algorithmisch sortiert (Recency × Relevance × Quality). |
| X3 | **Smart Search & Filter UX** (Mobile: Bottom-Sheet, Desktop: Sidebar) | Hoch | Mittel | Usability | Filter-Chips mit Counts, „Zurücksetzen“, URL-Sync, „Keine Ergebnisse → Zeige ähnliche Kategorien/Series“. |
| X4 | **Notification Center Redesign** (Tabs: Ungelesen / Alle / Stumm, Batch-Actions, Gruppierung) | Mittel | Mittel | Usability | Aktuell überladen. Virtuelle Liste (react-window), „Alle als gelesen“, „Stummschalten pro Typ“ direkt in Item. |
| X5 | **Micro-Interactions & Feedback** (Optimistic UI überall, Toast-Richtlinien, Skeleton → Content Morphing) | Mittel | Niedrig | Polish | `useOptimistic` Pattern vereinheitlichen. Toasts: Success/Error/Info konsistent. Skeleton → Content Transition (Crossfade). |
| X6 | **Redaktions-Editor UX** (Split View: Markdown ↔ Preview, Inline Media Upload, Inline SEO-Check) | Hoch (Intern) | Hoch | Efficiency | TipTap/ProseMirror oder `@uiw/react-md-editor`. Drag-Drop Images → Blob Upload → Auto-Insert. Live SEO-Score. |
| X7 | **Contextual Help / Tooltips** (Score-Legende, Template-Felder, Admin-Actions) | Niedrig | Niedrig | Onboarding | `Tooltip` Komponenten für Icons (Info-Circle). Reduziert Support-Anfragen. |
| X8 | **Share & Export UX** (Web Share API Fallback, Custom OG Image Generator für Reviews) | Mittel | Niedrig | Virality | Share-Button → Native Share Sheet (Mobile) / Custom Modal (Desktop). OG Image: Review-Cover + Score + Title generiert (Vercel OG / @vercel/og). |
| X9 | **Error Recovery & Guidance** (404 → Suche, 500 → Support-Link + Retry, Offline-Page mit Service Worker) | Mittel | Niedrig | Resilience | `next-pwa` für Offline-Caching. 404-Page mit „Meintest du…?“ (Search Suggestions). |

---

## 4. Phased Roadmap

### Phase 1: Quick Wins & Fundament (Woche 1–6)
**Ziel:** Messbare UX/UI-Verbesserungen ohne große Architektur-Änderungen. Fundament für Skalierung legen.

| Deliverable | Feature / UI / UX | KPI / Metrik |
|-------------|-------------------|--------------|
| F1: Quick Verdict Card (Mobile) | Feature + UI | Scroll-Tiefe bis CTA -30%, Mobile Conversion +10% |
| F2: Smart Lists (3 Hubs launch) | Feature + SEO | Organic Traffic +15% auf Hub-Pages, Time-on-Page +20% |
| F3: Price Drop Alerts (Backend + UI) | Feature | Alert-Subscriptions > 5% der Review-Visitors |
| U1: Design Tokens + Storybook Setup | UI | 100% Komponenten dokumentiert, 0 Hardcoded Colors in neuen PRs |
| U3: State-Abdeckung für Top-10 Pages | UI | 0 Missing Loading/Empty/Error States in Audit |
| U4: A11y-Gate in CI (axe-core) | UI + A11y | CI fails bei A11y-Regression, Score ≥ 95 |
| U7: Image-Optimierung Review-Detail & Cards | UI + Perf | LCP Mobile < 2.5s (Lighthouse), CLS < 0.1 |
| X1: Guided Onboarding (Kategorien → Newsletter) | UX | Newsletter-Conversion +25%, Category-Sub-Rate +40% |
| X5: Micro-Interactions Standardisierung | UX | Toast-Consistency 100%, Optimistic UI bei allen Mutations |
| X9: 404/500/Offline Pages + SW | UX | 404-Bounce -20%, Offline-Page funktionell |

**Abhängigkeiten & Risiken:**
- Storybook-Setup erfordert initiale Investition (2–3 Tage).
- Image-Migration: Bestehende `src` Pfade prüfen (Blob URLs, External).
- Onboarding: Cookie-Consent Timing abstimmen (nicht vor Consent zeigen).

---

### Phase 2: Core Level-Up & Workflow-Tiefe (Woche 7–16)
**Ziel:** Redaktionelle Effizienz steigern, Community-Features vertiefen, Monetarisierung professionalisieren.

| Deliverable | Feature / UI / UX | KPI / Metrik |
|-------------|-------------------|--------------|
| F4: Redaktions-Workflow (Draft→Review→Publish) | Feature + UX (Admin) | Review-Time-to-Publish -30%, 0 versehentliche Publishes |
| F5: Video-Integration (Chapters, Embeds) | Feature + UI | Video-CTR > 8%, Verweildauer +25% auf Video-Reviews |
| F8: A/B-Test Framework (Affiliate/CTA) | Feature + Monetarisierung | Affiliate-Revenue +15% durch Winner-Varianten |
| F9: Consent Management (TCF 2.2) | Compliance + Feature | 100% Consent-Rate messbar, Legal-Sicherheit |
| F10: Sponsored Label Automation | Feature + Trust | 100% Sponsored-Content gelabelt, Schema.org valid |
| U2: Mobile-First Refactor (Review, Vergleich, Serien) | UI + UX | Mobile Usability Score (Lighthouse) ≥ 95, Task-Completion +20% |
| U6: Bundle-Analyse + Code-Splitting (Charts, Editor, Comparison) | Perf | JS-Bundle -25%, INP < 200ms |
| U8: RUM / CWV Monitoring (Vercel Speed Insights + Alerts) | Observability | LCP/INP/CLS Alerts < 5min, Regression-Detection automatisiert |
| X2: „Für dich“-Feed (Homepage Personalisierung) | UX | Return-Visitor Retention +15%, Feed-CTR > 12% |
| X3: Smart Search & Filter UX (Mobile Bottom-Sheet) | UX | Search-to-Result Time -30%, Mobile Filter-Usage +50% |
| X4: Notification Center Redesign | UX | Notification-Read-Rate +30%, Unsubscribe-Rate -20% |
| X6: Redaktions-Editor (Split View, Inline Upload, SEO Live) | UX (Intern) | Redakteur-Zeit/Review -40%, SEO-Score bei Publish ≥ 90 |

**Abhängigkeiten & Risiken:**
- Redaktions-Workflow: Datenbank-Migration + UI + Notifications + Tests = **größtes Einzelprojekt**.
- Video-Integration: YouTube API Quota, Twitch Embed Policies prüfen.
- A/B-Framework: Statistische Signifikanz erfordert Traffic (Mindestlaufzeit 2 Wochen/Variante).
- Mobile Refactor: Regressionstests für alle Breakpoints (E2E erweitern).

---

### Phase 3: Differenzierung, Skalierung & Polish (Woche 17–28)
**Ziel:** Einzigartige Features bauen, Internationalisierung, Plattform-Effekte nutzen.

| Deliverable | Feature / UI / UX | KPI / Metrik |
|-------------|-------------------|--------------|
| F6: Trust/Reputation Score (Nutzer) | Feature + Differenzierung | High-Trust-User Content > 30% der Interaktionen |
| F7: Multi-Language Pipeline (EN/DE) | Feature + Skalierung | EN-Traffic > 10% innerhalb 6 Monate |
| U5: Reduced Motion & Contrast Tokens final | UI + A11y | 100% Komponenten respektieren `prefers-reduced-motion` |
| U9: Dark Mode Polish (Semantic Tokens Only) | UI | 0 Hardcoded Colors in Codebase (ESLint Rule) |
| X7: Contextual Help / Tooltips (Score, Templates, Admin) | UX | Support-Tickets -25% für dokumentierte Features |
| X8: Share & Export UX (Native Share, OG Image Generator) | UX + Virality | Share-Rate +40%, Custom OG Images für 100% Reviews |
| **New:** Community-Guides Integration (Wiki → Review Links) | Feature | Guide-Views +50%, Cross-Link-CTR > 5% |
| **New:** API v1 für Partner/Embeds (Rate-Limited, Documented) | Platform | 3+ Partner-Integrationen, Embed-Impressions > 10k/Monat |

**Abhängigkeiten & Risiken:**
- Trust-Score: Algorithmische Fairness prüfen (Gaming/Manipulation).
- Multi-Language: Übersetzungsqualität (KI + Human Review), SEO hreflang.
- API: Versionierung, Auth (API Keys), Documentation (OpenAPI), Developer Portal.

---

## 5. Offene Punkte & Nächste Schritte

### Konkrete Rückfragen zur Schärfung

| # | Frage | Relevanz |
|---|-------|----------|
| 1 | **Team-Kapazität:** Wie viele Devs (FE/BE/Fullstack), Designer, Redakteure stehen pro Phase zur Verfügung? | Phasen-Dauer & Parallelisierung |
| 2 | **Monetarisierungs-Ziel:** Welcher Umsatz-Anteil soll über Affiliate vs. Sponsored vs. Direkte Deals kommen? | Priorisierung F8, F10, A/B-Framework |
| 3 | **Content-Strategie:** Wie viele Reviews/Monat (Redaktion + Community)? Skaliert Pipeline linear? | Redaktions-Workflow (F4) Dringlichkeit |
| 4 | **Internationalisierung:** Ist EN-Launch 2025/2026 fest geplant? | F7 Priorität |
| 5 | **Analytics-Stack:** Vercel Analytics, GA4, Matomo, Custom? Event-Tracking konsistent? | RUM (U8), A/B (F8), Conversion-Messung |
| 6 | **Design-Ressourcen:** Figma-Lizenz, Design-System-Ownership (Dev vs. Design)? | U1, U2 Umsetzbarkeit |
| 7 | **Community-Moderation:** Aktuelle Tools ausreichend? Trust-Score (F6) ersetzt Moderation teilweise? | F6 Design-Entscheidung |
| 8 | **Technical Debt:** Gibt es bekannte „No-Go“-Bereiche (Legacy Code, fehlende Tests), die vor Phase 2 geräumt werden müssen? | Risiko-Minderung |

### Empfohlener erster Arbeitsschritt

> **„Roadmap-Kickoff Workshop“ (2–3 Stunden)**
> - Teilnehmer: PO, Lead Dev, Lead Design, 1 Redakteur, 1 Community-Manager
> - Agenda:
>   1. **Priorisierung validieren** (RICE-Scoring für Top-10 Maßnahmen)
>   2. **Kapazitäts-Planung** (Wer macht was wann? Abhängigkeiten klären)
>   3. **Definition of Done & Metriken** je Maßnahme festlegen
>   4. **Quick-Win-Sprint planen** (Phase 1, Woche 1–2: F1, U4, U7, X1, X5)
>   5. **Risiken & Blocker** identifizieren (Migrationen, API-Quotas, Legal)
> - Output: **Sprint-0 Backlog** in Linear/Jira/GitHub Projects mit Owner & Due Dates.