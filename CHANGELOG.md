# Changelog

Alle Änderungen an Nerdiction.de werden hier dokumentiert.

Das Format basiert auf [Keep a Changelog](https://keepachangelog.com/de/1.0.0/),
und dieses Projekt hält sich an [Semantische Versionierung](https://semver.org/lang/de/v2.0.0.html).

## [Unreleased]

### Hinzugefügt

- **Erweiterte Benachrichtigungs-Präferenzen (PKG-6 & PKG-7)**: Cron Job für Daily/Weekly Digests (`/api/cron/notification-digest?type=daily|weekly`), E-Mail Versand via Nodemailer (gruppiert nach NotificationType), Push Digest via `sendPushToUsers` (Batch + Dedupe); UI Settings Page `/einstellungen/benachrichtigungen` mit 3 Tabs: "Typen & Kanäle" (Matrix: 12 Types × 3 Kanäle mit Toggle + Frequency Select), "Frequenz" (Radio Group pro Kanal), "Stummschaltungen" (Liste mit Entstummen); Test-Buttons für In-App, E-Mail, Push; Feature-Flags `FEATURE_ENHANCED_NOTIFICATION_PREFS`, `FEATURE_NOTIFICATION_DIGEST`, `FEATURE_PUSH_NOTIFICATIONS`, `FEATURE_NOTIFICATION_MUTES`; Integration in `/einstellungen` als Link; reversible Migration; 937 Tests grün
- **Erweiterte Benachrichtigungs-Präferenzen (PKG-5)**: API Routes für Mutes (`GET/POST /api/user/notification-mutes`, `DELETE /api/user/notification-mutes/[id]`) und Push Subscriptions (`GET/POST/DELETE /api/user/push-subscription`); GET Mutes listet alle Mutes mit aufgelösten Target-Infos (Titel, Slug, URL); POST Mutes erstellt Stummschaltung für REVIEW/COLLECTION/SERIES/USER; DELETE Mute prüft Owner-Berechtigung; Push Subscription GET gibt Status + VAPID Public Key; POST speichert/aktualisiert Subscription (endpoint, p256dh, auth, userAgent); DELETE entfernt Subscription; Feature-Flag Guards: `FEATURE_NOTIFICATION_MUTES`, `FEATURE_PUSH_NOTIFICATIONS`, `FEATURE_ENHANCED_NOTIFICATION_PREFS`; Rate-Limits (Mutes 30/min, Push 10/min); VAPID Config Check (503 wenn nicht konfiguriert); Integration-Tests: `tests/api/user/notification-mutes.test.ts` (18 Tests), `tests/api/user/push-subscription.test.ts` (19 Tests)
- **Erweiterte Benachrichtigungs-Präferenzen (PKG-4)**: API Routes für User Preferences (`GET/PATCH /api/user/notification-preferences`) und Test-Notifications (`POST /api/user/notification-preferences/test`); GET lädt alle Preferences gruppiert nach Type; PATCH erlaubt Bulk-Updates mit Validierung (Type, Channel, Frequency, Enabled); POST Test sendet Test-Notification über IN_APP (erstellt Notification), EMAIL (logged, MVP) oder PUSH (via `sendPushToUser`); Feature-Flag Guard `FEATURE_ENHANCED_NOTIFICATION_PREFS`; Rate-Limits (30/min Updates, 5/min Tests); `unstable_cache` 60s + Tag-Invaliderung; Integration-Tests: `tests/api/user/notification-preferences.test.ts` (23 Tests)
- **Social Sharing & Viral Loops**: Zentralisierte Share-Buttons für Reviews, Listen, Serien, Profile & News (6 Plattformen: Twitter/X, Bluesky, Mastodon, Reddit, Discord, Copy Link); konsolidierte 4 alte Komponenten (`ShareButton` Collections, `SeriesShareButton`, `ReviewCompareShareButton`, `ShareButtons` Reviews) in `ui/ShareButtons` mit 3 Varianten (inline, dropdown, minimal); OG/Twitter Meta-Tags via `share-meta.ts` für alle 4 Content-Types + News; Server-seitiges Tracking via `POST /api/share/track` (Rate-Limit 30/min/IP, Batch-Insert, JSON Counter-Increment); Mastodon Instance-Auswahl via Dialog; Accessibility (ARIA, Fokus, Keyboard); Dark Mode Support; Feature-Flags `FEATURE_SOCIAL_SHARING`, `FEATURE_SHARE_TRACKING`; reversible Migration mit `ShareEvent`, `shareCounts` JSON; Unit-Tests (Share URLs 19, Share Meta 28, ShareButtons 7), Integration-Tests (Tracking API 9), E2E-Tests (`tests/social-sharing.e2e.ts`)

- **Review-Template-System**: Strukturierte Review-Vorlagen für konsistente Inhalte; 3 Standard-Templates (Standard-Game, Hardware, Movie/Series) als JSON in `src/templates/reviews/`; Admin: Template-Auswahl beim Erstellen (`/admin/reviews/new`), strukturierter Editor mit Tabs/Accordion (Pflichtfelder markiert, Validierung, Template-Wechsel mit Content-Migration); Prisma: `Review.templateId`, `templateData` (JSON), `templateVersion`; API: `GET /api/templates/reviews` (Template-Liste), erweiterte `POST/PUT /api/reviews` mit Template-Validierung; Frontend: Template-Renderer auf Review-Detailseiten mit Schema.org Microdata (Review, ItemReviewed, Pros/Cons als ItemList); Feature-Flag `FEATURE_REVIEW_TEMPLATES` (Default: false); `unstable_cache` 5 Min + Tag-Invaliderung; 3 Templates (Game, Hardware, Movie/Series) mit Pflichtfeldern (Einleitung, Gameplay/Specs/Plot, Grafik/Verarbeitung/Handlung, Sound/Schauspiel/Regie, Pros, Cons, Fazit); Template-Wechsel migriert Inhalte per Feld-ID-Mapping; Barrierefreiheit (Labels, ARIA, Fokus-Management, Reduced Motion); responsive (Mobile: Accordion, Desktop: Tabs)

- **Personalisierte Empfehlungen**: "Für dich empfohlen" auf Startseite (`/`) und "Auch interessant" auf Review-Detailseiten (`/reviews/[slug]`); basiert auf Nutzer-Signalen (Bewertungen, Bookmarks, Follows, Leseverlauf, Kategorie-Abos); Content-Based + Collaborative Filtering (User-User, Item-Item) + Trending Fallback; MMR-Diversifizierung (lambda=0.3); Begründungen pro Empfehlung (z. B. "Weil du 'Elden Ring' mit 9/10 bewertet hast", "Von FromSoftware", "Beliebt in Kategorie Games"); Dismiss-Funktion pro Empfehlung (persistiert 30 Tage, optimistische UI); Feature-Flag `FEATURE_PERSONALIZED_RECOMMENDATIONS`; Toggle in `/einstellungen` (Opt-in, Default an); `unstable_cache` Home 5 Min / Detail 15 Min + Tag-Invaliderung bei Mutationen; Prisma Model `RecommendationDismiss` + `personalizedRecommendationsEnabled` auf `TwitchUser`; reversible Migration; API Routes `GET/POST /api/recommendations` (Home), `GET /api/reviews/[slug]/recommendations` (Detail), `POST /api/recommendations/dismiss`, `GET/POST /api/user/recommendations-preference`; Client Hooks `useRecommendations`, `useReviewRecommendations`; UI: `RecommendationsSection` (Grid), `ReviewRecommendations` (Horizontal Scroll), `RecommendationCard` mit Dismiss-Menu; 122 Tests (Unit: Signals, Candidates, Scoring, MMR, Reason, Dismiss; Integration: API Routes; E2E: Hooks, Dismiss, Toggle); Settings Toggle in `/einstellungen` mit API `GET/POST /api/user/recommendations-preference`

- **Community Q&A auf Reviews**: Fragen & Antworten pro Review (StackOverflow-light Pattern) unter `/reviews/[slug]`; Fragen erstellen/bearbeiten/löschen (Owner), Antworten erstellen/bearbeiten/löschen (Owner); Upvote/Downvote auf Fragen & Antworten (optimistische UI, Selbst-Vote-Schutz); Antwort als "Lösung" akzeptieren (nur Fragesteller); Benachrichtigungen für Review-Autor bei neuer Frage, Fragesteller bei neuer Antwort, Answer-Autor bei Akzeptanz; Feature-Flag `FEATURE_COMMUNITY_QA`; `unstable_cache` 60s + Tag-Invaliderung; Prisma Models `ReviewQA`, `QAAnswer`, `QAVote` + Enum `QAStatus`; reversible Migration; Unit- & Integration-Tests (35 API + 25 Unit Tests)

- **Review-Serien / Multi-Part Reviews**: Kuratierte Review-Serien für Franchises, DLC-Reihen, Staffeln etc. über `/serien` (Übersicht mit Suche, Sortierung, Pagination) und `/serien/[slug]` (Detail mit allen Teilen, Scores, Release-Daten, Share-Button, SEO/OG-Tags); Admin-UI unter `/admin/serien` für CRUD + Drag-and-Drop-Reorder; Review-Detail-Integration: "Teil X von Y" Badge mit Tooltip-Navigation; Review-Card-Erweiterung: Serien-Badge; Such-API-Erweiterung: `series` Feld in Response; Admin-API Routes: `GET/POST/PATCH/DELETE /api/admin/serien`, `POST /api/admin/serien/[slug]/reorder`, `POST/DELETE /api/admin/serien/[slug]/items`; Feature-Flag `FEATURE_REVIEW_SERIES`; `unstable_cache` 60s/30s + Tag-Invaliderung; Prisma Models `ReviewSeries` + `ReviewSeriesItem` + Denormalisierung `Review.seriesId/seriesOrder`; reversible Migration; Unit- & Integration-Tests
- **Review-Vergleich erweitern**: Bis zu drei Reviews parallel vergleichen via `/reviews/vergleichen?ids=slug1,slug2,slug3`; Tabs für Übersicht (Pros/Cons), Specs (technische Daten aus `specs`/`metadata` JSON), Preise (Preisverlauf mit SVG-Diagramm + aktuelle Deals), Medien (Screenshots Gallery mit Lightbox, YouTube-Videos); erweiterte ScoreCompare-Komponente für 2–3 Reviews mit Durchschnitt; Share-Button (Web Share API + Clipboard Fallback); backward-kompatibel zu `?a=slug1&b=slug2`; `unstable_cache` 60s; Feature-Flag `FEATURE_REVIEW_COMPARE_ENHANCED`; Barrierefreiheit (ARIA Tabs, Keyboard-Navigation, Reduced Motion); keine neue Migration nötig (nutzt bestehende Review-Felder)

- **Kategorie-Abos / Category Subscriptions**: Nutzer können Kategorien (Games, Hardware, Movies, Series) abonnieren/abbestellen via `/einstellungen/kategorien` (Toggle-Switches, optimistische UI, Toast-Bestätigungen); abonnierte Kategorien als Chips auf Startseite (`HomeSubscribedCategoryChips`) und öffentlichem Profil (`PublicProfile`) mit Links zu `/suche?category=GAMES`; In-App-Benachrichtigungen bei neu veröffentlichten Reviews in abonnierten Kategorien (Notification Type `category_new_review`, Dedupe via `uniqueKey`, Batch-Insert mit `skipDuplicates`); Feature-Flag `FEATURE_CATEGORY_SUBSCRIPTIONS`; `unstable_cache` 60s für User-Subscriptions & Category-Subscribers + Tag-Invaliderung bei Mutationen; API Routes `GET/POST/DELETE /api/me/categories/subscriptions` + `GET /api/me/categories/subscriptions/[category]`; Kategorie-Mapping Review.category (String: "game"/"hardware"/"amazon"/"movie"/"series") → ReviewCategory Enum (GAMES/HARDWARE/MOVIES/SERIES) mit "amazon" → HARDWARE; 36 Tests (Unit, Integration)

- **Review Collections Follow**: Listen folgen/entfolgen (`/api/listen/[slug]/follow`); Follower-Count auf Listen-Detail (SSR); Gefolgte Listen verwalten in `/einstellungen/listen` (Tab "Gefolgt", Cursor-Pagination, Unfollow); Feed-Integration: neue Items gefolzter Listen in `/feed` (Parameter `includeCollections`); Benachrichtigungen bei neuen Items in gefolgten Listen (In-App, Type `COLLECTION_ITEM_ADDED`); Owner-Modal mit Follower-Liste (Avatar, Name, Profil-Link, Pagination); Items zu Listen hinzufügen/entfernen via `/api/listen/[slug]/items` (Owner only, Max 100, Published-Check, Duplikat-Schutz); Feature-Flag `FEATURE_COLLECTIONS_FOLLOW`; `unstable_cache` 30s/60s + Tag-Invaliderung
- **Leseverlauf / Reading History**: Automatisches Tracking gelesener Reviews (Scroll-Tiefe ≥50% ODER Verweildauer ≥30s); persönliche Verlaufsseite `/verlauf` mit SSR, Pagination, Delete/Leeren-Funktionen; Lesefortschritts-Badge auf Review-Detailseiten (SSR + Client-Hydration); Datenschutz-Toggle in `/einstellungen` (Opt-in, Default aus); Feature-Flag `FEATURE_READING_HISTORY`; Retention 180 Tage; `unstable_cache` 30s + Tag-Invaliderung; Debounced Client-Tracking (10s) mit IntersectionObserver + Visibility API
- **Erweiterte Suchfilter**: Release-Datum-Range (`releaseDateFrom`/`releaseDateTo`), Preis-Range (`minPrice`/`maxPrice` via PriceHistory/Deals/Hardware MSRP), Plattform-Multi-Select (PC, PS5, PS4, Xbox Series, Xbox One, Switch) via Metadata/JSON & Hardware-Type, "Nur mit Video" (`hasVideo`), "Nur mit Deal" (`hasDeal`), Developer/Publisher-Suche (ILIKE auf JSON Metadata); progressive Disclosure UI ("Weitere Filter" einklappbar); Feature-Flag `FEATURE_ADVANCED_SEARCH_FILTERS`; URL-shareable Parameter; kombinierbar mit bestehenden Filtern (Kategorie, Score, Tags, Sortierung)
- **Review Reactions (Emoji-Reaktionen)**: GitHub-Style Reaktionen (👍 ❤️ 🎉 🤔 😢 😡) auf Reviews; Anzeige der Zähler pro Emoji + Gesamtzahl; eigene Reaktion wird hervorgehoben (Toggle via Klick); optimistische UI mit sofortigem Feedback & Rollback bei Fehler; server-seitige Aggregation via Prisma `groupBy`; `unstable_cache` 60s + Tag-Invaliderung; Feature-Flag `FEATURE_REVIEW_REACTIONS`; Einbindung in Review-Detailseite (SSR für initiale Zähler, Client-Hydration für eigene Reaktion) und Review-Cards (Top-Reaktion als Badge)
- **Review Collections / Kuratierte Listen**: Öffentliche Listen-Übersicht `/listen` mit Filter (Suche, Sortierung) und Pagination; Listen-Detailseiten `/listen/[slug]` mit SEO-optimiertem SSR, Review-Karten im Grid, Pagination, Owner-Mode (Reviews hinzufügen/entfernen, Drag-and-Drop-Reorder, Metadaten bearbeiten); Eigene Listen-Verwaltung `/einstellungen/listen`; Profil-Tab "Listen" auf `/u/[username]` für öffentliche Listen anderer Nutzer; Share-Button (Web Share API + Clipboard Fallback + Toast); Open Graph & Twitter Card Tags auf Listen-Detailseiten; Soft-Delete mit `deletedAt`; Max 100 Items pro Liste; Cursor-Pagination; `unstable_cache` (Listen-Übersicht 60s, Detail 30s)
- **Öffentliche Nutzerprofile & Follow-System**: Profilseiten `/u/[username]` mit Bio, Avatar, Stats, öffentlichen Bewertungen/Bookmarks (Tabs, Pagination); Follow/Unfollow-Buttons mit optimistischer UI; Follower/Following-Listen; Aktivitäts-Feed `/feed` mit Bewertungen und Bookmarks gefolgter Nutzer; Benachrichtigungs-System (Header-Glocke mit Badge, Dropdown, `/benachrichtigungen` Seite, Filter ungelesen/alle, Als-gelesen-markieren); Profil-Einstellungen `/einstellungen/profil` (Bio max 500 Zeichen, Sichtbarkeits-Toggles für Profil/Bewertungen/Bookmarks)
- Full-Text Search mit Relevanz-Ranking: Dedizierte Suchseite `/suche`, API `/api/reviews/search` mit Relevanz-Sortierung (Titel > Tags > Inhalt), Highlighting von Suchbegriffen, Filter (Kategorie, Score, Tags), Pagination, URL-shareable Parameter, Empty-State mit Vorschlägen
- Review als PDF exportieren: `/api/reviews/[slug]/pdf` Endpoint, `ReviewPdfDownload` Button, `ReviewPdfLayout` mit Deckblatt, Inhaltsverzeichnis, Metadaten, Markdown-Rendering, Hardwarespecs, `markdown-to-pdf` Konverter
- Kommentar-Voting (Up/Down) auf Review-Kommentaren: `score` auf `Comment`, Voting-Buttons, Score-Anzeige, eigene Stimme
- Kommentar-Antworten (verschachtelte Kommentare) auf Reviews: `parentId` auf `Comment`, "Antworten"-Button, Antwortformular, eingerückte Kinder-Kommentare
- Newsletter Double-Optin mit Bestätigungsseite (`/newsletter/confirm/[token]`) und Abmeldeseite (`/newsletter/unsubscribe/[token]`)
- Deals- und Preisverlauf-Widget auf Review-Detailseiten (`/api/reviews/[id]/deals`, `/api/reviews/[id]/price-history`, `DealsWidget`)
- Unit-Test-Framework Vitest (`npm test`, `vitest.config.ts`)
- Zentrale Qualitätsschranke `scripts/verify.sh` (`npm run verify`) mit Build, Type-Check, Lint und Tests
- CI-Workflow (`.github/workflows/ci.yml`) bei jedem Push auf `main` und `auto/dev`
- Pre-Commit-Hook (`.husky/pre-commit`): Format, Lint, Secret-Scan
- Projektdokumentation unter `docs/` (PROGRESS, ROADMAP, DECISIONS, Feature-Spezifikationen)

## [Unreleased]

### Behoben

- **Build- und Type-Check-Fixes**: 
  - @types/node auf ^22 aktualisiert (kompatibel mit Vitest 5 und Node 22 CI)
  - Fehlendes `ReviewCompareView` Component für `/reviews/vergleichen` Seite hinzugefügt
  - Null-Handling für `specs`/`metadata` im Content-Pipeline QA-Phase korrigiert
  - `scripts/` Ordner aus tsconfig exclude aufgenommen (vermeidet irrelevante Script-Fehler)
- **Lighthouse CI Integration**: Workflow (`.github/workflows/lighthouse.yml`) mit Desktop/Mobile Performance Budgets, Konfiguration (`lighthouserc.json`, `lighthouserc.mobile.json`), npm-Scripts (`lighthouse`, `lighthouse:desktop`, `lighthouse:mobile`), `verify.sh` mit optionalem Lighthouse-Run
- **Dark Mode System Sync**: Inline-Script in `<head>` (`ThemeInitScript`) für flash-freie Initialisierung, System-Preference-Listener in `ThemeProvider` für Live-Umschaltung ohne Reload
- **Error Boundaries & Loading States**: Globale `global-error.tsx`, seiten-spezifische `error.tsx` (Reviews, Vergleich, Serien, Suche), `loading.tsx` Skeletons für Review-Vergleich & Serien-Übersicht
- **Template-Validierung**: `create-service.ts` & `review-service.ts` validieren `templateData` gegen Template-Schema, API gibt Validierungsdetails im Fehler zurück
- **Template Data Migration**: Client-sicheres Utility `review-template-utils.ts` mit `mapTemplateData`, `ReviewTemplateEditor` nutzt es für Template-Wechsel mit Content-Migration
- **Admin Series API**: `GET /api/admin/serien` mit Pagination, Suche, Sortierung, Filtern (Type, Visibility, OwnerId), Cache-Tags (30s TTL)
- **E2E Tests für Embed-Feature**: `tests/embed.e2e.ts` testet `/embed.js`, Embed-APIs (Review/Collection/Series) und Embed-Buttons auf Detail-Seiten
- **Type-Safety**: `getMuteTargetTypeIcon` in `notification-mutes.ts` wiederhergestellt, `tests/` aus `tsconfig.json` exkludiert
- **Accessibility**: `NotificationCard` in `NotificationsPage.tsx` - article mit onClick durch semantisch korrekte Link/Button-Struktur ersetzt (WCAG 2.1 AA)
- **Newsletter Test**: Umlaut-Erwartung im Test korrigiert (`bestaetige` → `bestätige`)
- **TypeScript no-explicit-any Bereinigung**: 7 Source-Files bereinigt (`src/app/api/share/track/route.ts`, `src/components/charts/benchmark-chart.tsx`, `src/components/profiles/PublicProfile.tsx`, `src/components/reviews/adaptive-summary.tsx`, `src/lib/forum-generation.ts`, `src/lib/image-generation.ts`, `src/lib/share-meta.ts`, `src/lib/tavily.ts`) – alle `any`-Typen durch konkrete Interfaces/Types ersetzt; `tsc --noEmit` grün

### Hinzugefügt

- **Accessibility Audit Foundation**: axe-core Integration für automatisierte Accessibility-Tests, E2E-Test-Suite (`tests/accessibility.e2e.ts`) für WCAG 2.1 AA Compliance auf Kernseiten (Home, Reviews, Serien, Suche, Vergleich), Unit-Test für axe-core Setup (`tests/accessibility/a11y.test.tsx`)
- **Kooperationen-Seite komplett überarbeitet** (`/kooperationen`): Neues Business-fokussiertes Design mit Hero (Stats, Trust-Badges, Dual-CTA), 4 Service-Karten (Game Reviews, Hardware Tests, Sponsored Content, Launch Support), 6-Schritt-Prozess mit Details-Accordion, 3 Testimonials, 4 Prinzipien-Karten (Unabhängigkeit, Transparenz, Ehrlichkeit, Kommunikation), FAQ-Accordion (6 Fragen), Final-CTA mit direktem Mailto-Links zu Fachredaktionen. Schema.org Service/Organization Markup für SEO. Vollständig responsive, WCAG 2.1 AA konform.

- **Admin API für Review-Serien vervollständigt**: GET `/api/admin/serien` listet nun alle Serien (inkl. gelöschte) mit Pagination, Suche, Sortierung und Filtern (Typ, Sichtbarkeit, Owner). Nutzt neue Server-Funktion `getSeriesListForAdmin` mit dediziertem Cache-Tag `series:admin:list` (30s TTL).

### Behoben

- **Review-Template-Editor: Template-Wechsel Migration**: Implementierung der `mapTemplateData` Funktion für automatisches Migrieren von Inhalten beim Template-Wechsel. Felder werden anhand der ID zwischen Quell- und Ziel-Template gemappt. Neue Utility-Datei `review-template-utils.ts` für client-seitige Nutzung (keine `fs` Abhängigkeit).

### Hinzugefügt

- **Review-Embed für externe Sites**: Einbettbare Widgets für Reviews, Listen und Serien via `<script async src="https://nerdiction.de/embed.js"></script><div data-nerdiction-embed="review" data-slug="..."></div>`; Shadow DOM Isolation (keine CSS-Konflikte), Themeable (auto/light/dark), Responsive (Container-Queries), No-Cookie/Privacy-First (keine Cookies, `data-consent="false"` deaktiviert Analytics), CSP-kompatibel; 3 Content-Types (review, collection, series) mit jeweils angepasstem Layout (Score/Pros/Cons, Item-Liste, Part-Liste); Embed-Modal auf Detailseiten (`/reviews/[slug]`, `/listen/[slug]`, `/serien/[slug]`) mit Live-Vorschau, Theme/Consent/Compact-Optionen, Copy-to-Clipboard; API Endpoints `/api/embed/review/[slug]`, `/api/embed/collection/[slug]`, `/api/embed/series/[slug]` (5 Min Cache + Tag-Invaliderung); `/embed.js` statisch serviert (1 Jahr Cache, immutable); Feature-Flag `FEATURE_REVIEW_EMBED` (Default: true); 1007 Tests grün; Type-Check, Build, Lint grün

### Geändert

- `NewsletterSubscription`: `isActive`-Standard auf `false` (erst nach Double-Optin aktiv), neue Felder `confirmationToken` und `confirmedAt`
- `POST /api/newsletter/subscribe`: legt inaktives Abonnement mit Bestätigungstoken an
- `TwitchUser`: neues Feld `readingHistoryEnabled` (Default `false`) für Opt-in-Status

### Intern

- Prisma-Migration `20261023120000_add_newsletter_double_optin` (rueckaertwaertszugaenglich)
- Prisma-Migration `20261024_add_reading_history` (reading_history Model + readingHistoryEnabled auf TwitchUser)

## [0.1.0] - 2026-10-15

### Hinzugefügt

- Erste öffentliche Version von Nerdiction.de
- Review-Plattform für Games, Filme, Serien, Hardware
- News-System mit RSS-Synchronisation
- Forum mit Kommentaren und Moderation
- Twitch-Streaming-Tools (Overlays, Befehle, Spenden, etc.)
- Newsletter-Anmeldung (Single-Optin)
