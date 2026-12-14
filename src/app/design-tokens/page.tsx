import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Design Tokens – Nerdiction Design System",
  description: "Übersicht aller Design Tokens: Farben, Abstände, Typografie, Schatten, Animationen, Breakpoints und mehr.",
  robots: { index: false, follow: true },
};

const colorTokens = [
  { name: "Background", light: "oklch(0.975 0.003 85)", dark: "oklch(0.14 0.004 90)", css: "--background", usage: "Seitenhintergrund" },
  { name: "Foreground", light: "oklch(0.185 0.006 90)", dark: "oklch(0.96 0.004 90)", css: "--foreground", usage: "Primärer Text" },
  { name: "Card", light: "oklch(1 0 0)", dark: "oklch(0.18 0.005 90)", css: "--card", usage: "Karten-Hintergrund" },
  { name: "Card Foreground", light: "oklch(0.185 0.006 90)", dark: "oklch(0.96 0.004 90)", css: "--card-foreground", usage: "Text auf Karten" },
  { name: "Popover", light: "oklch(1 0 0)", dark: "oklch(0.18 0.005 90)", css: "--popover", usage: "Popover-Hintergrund" },
  { name: "Primary", light: "oklch(0.48 0.22 12)", dark: "oklch(0.7 0.18 15)", css: "--primary", usage: "Primärfarbe (CTAs, Links, Akzente)" },
  { name: "Primary Foreground", light: "oklch(0.985 0 0)", dark: "oklch(0.13 0.005 90)", css: "--primary-foreground", usage: "Text auf Primärfarbe" },
  { name: "Secondary", light: "oklch(0.95 0.004 85)", dark: "oklch(0.22 0.006 90)", css: "--secondary", usage: "Sekundärer Hintergrund" },
  { name: "Muted", light: "oklch(0.952 0.003 85)", dark: "oklch(0.2 0.006 90)", css: "--muted", usage: "Gedämpfter Hintergrund" },
  { name: "Muted Foreground", light: "oklch(0.47 0.01 90)", dark: "oklch(0.68 0.008 90)", css: "--muted-foreground", usage: "Sekundärer Text" },
  { name: "Accent", light: "oklch(0.935 0.008 85)", dark: "oklch(0.24 0.008 90)", css: "--accent", usage: "Akzent-Hintergrund" },
  { name: "Destructive", light: "oklch(0.55 0.22 27)", dark: "oklch(0.62 0.2 25)", css: "--destructive", usage: "Fehler/Zerstörerische Aktionen" },
  { name: "Border", light: "oklch(0.9 0.006 85)", dark: "oklch(0.26 0.008 90)", css: "--border", usage: "Rahmenlinien" },
  { name: "Input", light: "oklch(0.915 0.005 85)", dark: "oklch(0.24 0.008 90)", css: "--input", usage: "Input-Hintergrund" },
  { name: "Ring", light: "oklch(0.48 0.22 12)", dark: "oklch(0.7 0.18 15)", css: "--ring", usage: "Fokus-Ring" },
  { name: "Success", light: "oklch(0.55 0.12 150)", dark: "oklch(0.72 0.14 150)", css: "--success", usage: "Erfolg/Grün" },
  { name: "Warning", light: "oklch(0.62 0.13 80)", dark: "oklch(0.75 0.13 85)", css: "--warning", usage: "Warnung/Gelb" },
  { name: "Info", light: "oklch(0.55 0.15 230)", dark: "oklch(0.7 0.15 230)", css: "--info", usage: "Info/Blau" },
];

const radiusTokens = [
  { name: "Radius SM", css: "--radius-sm", value: "calc(var(--radius) - 4px)", rem: "0.125rem (2px)" },
  { name: "Radius MD", css: "--radius-md", value: "calc(var(--radius) - 2px)", rem: "0.25rem (4px)" },
  { name: "Radius (Base)", css: "--radius", value: "0.375rem", rem: "0.375rem (6px)" },
  { name: "Radius LG", css: "--radius-lg", value: "calc(var(--radius) + 4px)", rem: "0.5rem (8px)" },
  { name: "Radius XL", css: "--radius-xl", value: "calc(var(--radius) + 8px)", rem: "0.75rem (12px)" },
  { name: "Radius 2XL", css: "--radius-2xl", value: "calc(var(--radius) + 12px)", rem: "1rem (16px)" },
  { name: "Radius 3XL", css: "--radius-3xl", value: "calc(var(--radius) + 16px)", rem: "1.25rem (20px)" },
  { name: "Radius 4XL", css: "--radius-4xl", value: "calc(var(--radius) + 20px)", rem: "1.5rem (24px)" },
];

const durationTokens = [
  { name: "Micro", css: "--dur-micro", value: "120ms", usage: "Sehr schnelle Interaktionen (Hover, Focus)" },
  { name: "Short", css: "--dur-short", value: "200ms", usage: "Standard-Übergänge (Tabs, Tooltips)" },
  { name: "Medium", css: "--dur-medium", value: "350ms", usage: "Modale Animationen, Karten-Hover" },
  { name: "Long", css: "--dur-long", value: "500ms", usage: "Seitenübergänge, komplexe Animationen" },
];

const easingTokens = [
  { name: "Standard", css: "--ease-standard", value: "cubic-bezier(0.16, 1, 0.3, 1)", usage: "Standard-Easing (Material-like)" },
  { name: "Snappy", css: "--ease-snappy", value: "cubic-bezier(0.4, 0, 0.2, 1)", usage: "Schnelle, reaktive Animationen" },
  { name: "Spring", css: "--ease-spring", value: "cubic-bezier(0.34, 1.56, 0.64, 1)", usage: "Federnde, verspielte Animationen" },
];

const fontTokens = [
  { name: "Sans (UI)", css: "--font-sans", value: "var(--font-public-sans)", fallback: "Public Sans", usage: "UI-Text, Buttons, Navigation" },
  { name: "Serif (Display)", css: "--font-serif", value: "var(--font-libre-bodoni)", fallback: "Libre Bodoni", usage: "Überschriften, Titel, Zitate" },
  { name: "Mono", css: "--font-mono", value: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", fallback: "System Mono", usage: "Code, Preise, Tabellenzahlen" },
];

const shadowTokens = [
  { name: "Shadow SM", css: "--shadow-sm", value: "0 1px 2px 0 rgb(0 0 0 / 0.05)", usage: "Subtile Erhöhung" },
  { name: "Shadow", css: "--shadow", value: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)", usage: "Standard-Schatten" },
  { name: "Shadow MD", css: "--shadow-md", value: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)", usage: "Karten, Dropdowns" },
  { name: "Shadow LG", css: "--shadow-lg", value: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)", usage: "Modale, Popover" },
  { name: "Shadow XL", css: "--shadow-xl", value: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)", usage: "Große Modale" },
  { name: "Shadow 2XL", css: "--shadow-2xl", value: "0 25px 50px -12px rgb(0 0 0 / 0.25)", usage: "Full-Screen Overlays" },
];

const breakpointTokens = [
  { name: "SM", value: "640px", usage: "Mobile Landscape / Small Tablet" },
  { name: "MD", value: "768px", usage: "Tablet Portrait" },
  { name: "LG", value: "1024px", usage: "Desktop Small / Tablet Landscape" },
  { name: "XL", value: "1280px", usage: "Desktop Standard" },
  { name: "2XL", value: "1536px", usage: "Large Desktop" },
];

const zIndexTokens = [
  { name: "Dropdown", value: "10", usage: "Dropdown-Menüs" },
  { name: "Sticky", value: "20", usage: "Sticky Header/Filter" },
  { name: "Modal Backdrop", value: "40", usage: "Modal-Hintergrund" },
  { name: "Modal", value: "50", usage: "Modal-Dialog" },
  { name: "Popover", value: "60", usage: "Popover, Tooltips" },
  { name: "Toast", value: "70", usage: "Toast-Benachrichtigungen" },
  { name: "Tooltip", value: "80", usage: "Tooltips" },
];

function ColorSwatch({ light, dark, css }: { light: string; dark: string; css: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex gap-1">
        <div
          className="w-8 h-8 rounded border border-border"
          style={{ backgroundColor: light }}
          title={`Light: ${light}`}
        />
        <div
          className="w-8 h-8 rounded border border-border"
          style={{ backgroundColor: dark }}
          title={`Dark: ${dark}`}
        />
      </div>
      <code className="text-xs font-mono text-muted-foreground">{css}</code>
    </div>
  );
}

function TokenRow<T>({ tokens, columns, render }: { tokens: T[]; columns: string[]; render: (t: T) => React.ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs font-semibold text-muted-foreground">
            {columns.map((col) => <th key={col} className="pb-2 px-3">{col}</th>)}
          </tr>
        </thead>
        <tbody>
          {tokens.map((token, i) => (
            <tr key={i} className={`border-b border-border/50 ${i % 2 === 1 ? "bg-muted/30" : ""}`}>
              {render(token)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function DesignTokensPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:py-12 space-y-16">
      <header className="space-y-3">
        <span className="kicker text-primary">Design System</span>
        <h1 className="font-serif text-4xl md:text-5xl font-semibold tracking-tight">
          Design Tokens Referenz
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Zentrale Übersicht aller Design-Tokens. Definiert in <code className="font-mono text-xs bg-muted px-1.5 rounded">src/app/globals.css</code>
          als CSS Custom Properties. Werden über Tailwind v4 <code className="font-mono text-xs bg-muted px-1.5 rounded">@theme inline</code>
          gemappt und stehen als Utility-Klassen zur Verfügung.
        </p>
      </header>

      {/* Colors */}
      <section id="colors" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold tracking-tight flex items-center gap-2">
          <span className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center">
            <span className="text-primary text-lg">🎨</span>
          </span>
          Farben
        </h2>
        <TokenRow
          tokens={colorTokens}
          columns={["Name", "Light", "Dark", "CSS Variable", "Verwendung"]}
          render={(t) => (
            <>
              <td className="py-3 px-3 font-medium">{t.name}</td>
              <td className="py-3 px-3"><ColorSwatch light={t.light} dark={t.dark} css={t.css} /></td>
              <td className="py-3 px-3"><code className="font-mono text-xs">{t.css}</code></td>
              <td className="py-3 px-3 text-muted-foreground">{t.usage}</td>
            </>
          )}
        />
      </section>

      {/* Border Radius */}
      <section id="radius" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold tracking-tight flex items-center gap-2">
          <span className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center">
            <span className="text-primary text-lg">🔘</span>
          </span>
          Border Radius
        </h2>
        <TokenRow
          tokens={radiusTokens}
          columns={["Name", "CSS Variable", "Berechneter Wert", "Beispiel"]}
          render={(t) => (
            <>
              <td className="py-3 px-3 font-medium">{t.name}</td>
              <td className="py-3 px-3"><code className="font-mono text-xs">{t.css}</code></td>
              <td className="py-3 px-3"><code className="font-mono text-xs">{t.value}</code> <span className="text-muted-foreground">({t.rem})</span></td>
              <td className="py-3 px-3">
                <div className="inline-flex items-center gap-2">
                  <div className="w-10 h-10 border border-border flex items-center justify-center" style={{ borderRadius: t.rem }}>
                    <div className="w-6 h-6 bg-primary/10" style={{ borderRadius: t.rem }} />
                  </div>
                  <code className="font-mono text-xs">rounded-{t.name.toLowerCase().replace("radius ", "").replace(" (base)", "")}</code>
                </div>
              </td>
            </>
          )}
        />
      </section>

      {/* Durations */}
      <section id="durations" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold tracking-tight flex items-center gap-2">
          <span className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center">
            <span className="text-primary text-lg">⏱️</span>
          </span>
          Animationsdauer
        </h2>
        <TokenRow
          tokens={durationTokens}
          columns={["Name", "CSS Variable", "Wert", "Verwendung"]}
          render={(t) => (
            <>
              <td className="py-3 px-3 font-medium">{t.name}</td>
              <td className="py-3 px-3"><code className="font-mono text-xs">{t.css}</code></td>
              <td className="py-3 px-3"><code className="font-mono text-xs">{t.value}</code></td>
              <td className="py-3 px-3 text-muted-foreground">{t.usage}</td>
            </>
          )}
        />
      </section>

      {/* Easing */}
      <section id="easing" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold tracking-tight flex items-center gap-2">
          <span className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center">
            <span className="text-primary text-lg">📈</span>
          </span>
          Easing Functions
        </h2>
        <TokenRow
          tokens={easingTokens}
          columns={["Name", "CSS Variable", "Bezier-Wert", "Verwendung"]}
          render={(t) => (
            <>
              <td className="py-3 px-3 font-medium">{t.name}</td>
              <td className="py-3 px-3"><code className="font-mono text-xs">{t.css}</code></td>
              <td className="py-3 px-3"><code className="font-mono text-xs">{t.value}</code></td>
              <td className="py-3 px-3 text-muted-foreground">{t.usage}</td>
            </>
          )}
        />
      </section>

      {/* Typography */}
      <section id="typography" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold tracking-tight flex items-center gap-2">
          <span className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center">
            <span className="text-primary text-lg">🔤</span>
          </span>
          Typografie
        </h2>
        <TokenRow
          tokens={fontTokens}
          columns={["Name", "CSS Variable", "Font Stack", "Verwendung"]}
          render={(t) => (
            <>
              <td className="py-3 px-3 font-medium">{t.name}</td>
              <td className="py-3 px-3"><code className="font-mono text-xs">{t.css}</code></td>
              <td className="py-3 px-3"><code className="font-mono text-xs">{t.value}</code></td>
              <td className="py-3 px-3 text-muted-foreground">{t.usage}</td>
            </>
          )}
        />
        <div className="grid gap-4 md:grid-cols-3">
          <div className="p-4 border border-border rounded-xl bg-card">
            <p className="font-sans text-lg font-medium">Public Sans (UI)</p>
            <p className="text-muted-foreground mt-1">Buttons, Navigation, Body-Text, Formulare</p>
          </div>
          <div className="p-4 border border-border rounded-xl bg-card">
            <p className="font-serif text-lg font-semibold">Libre Bodoni (Display)</p>
            <p className="text-muted-foreground mt-1">Überschriften, Titel, Hero-Text, Zitate</p>
          </div>
          <div className="p-4 border border-border rounded-xl bg-card">
            <p className="font-mono text-lg">System Mono</p>
            <p className="text-muted-foreground mt-1">Code, Preise, tabellarische Zahlen</p>
          </div>
        </div>
      </section>

      {/* Shadows */}
      <section id="shadows" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold tracking-tight flex items-center gap-2">
          <span className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center">
            <span className="text-primary text-lg">🌑</span>
          </span>
          Schatten
        </h2>
        <TokenRow
          tokens={shadowTokens}
          columns={["Name", "CSS Variable", "Wert", "Verwendung"]}
          render={(t) => (
            <>
              <td className="py-3 px-3 font-medium">{t.name}</td>
              <td className="py-3 px-3"><code className="font-mono text-xs">{t.css}</code></td>
              <td className="py-3 px-3"><code className="font-mono text-xs">{t.value}</code></td>
              <td className="py-3 px-3 text-muted-foreground">{t.usage}</td>
            </>
          )}
        />
        <div className="flex flex-wrap gap-4">
          {shadowTokens.map((t, i) => (
            <div key={i} className="flex items-center gap-3 p-3 border border-border rounded-xl bg-card" style={{ boxShadow: t.value }}>
              <code className="font-mono text-xs">{t.name}</code>
              <span className="text-sm text-muted-foreground">{t.usage}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Breakpoints */}
      <section id="breakpoints" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold tracking-tight flex items-center gap-2">
          <span className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center">
            <span className="text-primary text-lg">📐</span>
          </span>
          Breakpoints
        </h2>
        <TokenRow
          tokens={breakpointTokens}
          columns={["Name", "Wert", "Verwendung"]}
          render={(t) => (
            <>
              <td className="py-3 px-3 font-medium">{t.name}</td>
              <td className="py-3 px-3"><code className="font-mono text-xs">{t.value}</code></td>
              <td className="py-3 px-3 text-muted-foreground">{t.usage}</td>
            </>
          )}
        />
      </section>

      {/* Z-Index */}
      <section id="z-index" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold tracking-tight flex items-center gap-2">
          <span className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center">
            <span className="text-primary text-lg">📚</span>
          </span>
          Z-Index Scale
        </h2>
        <TokenRow
          tokens={zIndexTokens}
          columns={["Name", "Wert", "Verwendung"]}
          render={(t) => (
            <>
              <td className="py-3 px-3 font-medium">{t.name}</td>
              <td className="py-3 px-3"><code className="font-mono text-xs">{t.value}</code></td>
              <td className="py-3 px-3 text-muted-foreground">{t.usage}</td>
            </>
          )}
        />
      </section>

      {/* Category Colors */}
      <section id="category-colors" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold tracking-tight flex items-center gap-2">
          <span className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center">
            <span className="text-primary text-lg">🏷️</span>
          </span>
          Kategorien-Farben (Review Categories)
        </h2>
        <p className="text-muted-foreground">
          Definiert in <code className="font-mono text-xs bg-muted px-1.5 rounded">src/lib/review-category.ts</code>. 
          Werden über <code className="font-mono text-xs bg-muted px-1.5 rounded">--cat</code> CSS-Variable an Komponenten übergeben.
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { name: "Games", color: "oklch(0.6 0.2 280)", icon: "🎮" },
            { name: "Movies", color: "oklch(0.55 0.22 12)", icon: "🎬" },
            { name: "Series", color: "oklch(0.5 0.15 300)", icon: "📺" },
            { name: "Hardware", color: "oklch(0.45 0.1 200)", icon: "⌨️" },
          ].map((cat) => (
            <div key={cat.name} className="p-4 border border-border rounded-xl bg-card">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{cat.icon}</span>
                <div>
                  <p className="font-medium">{cat.name}</p>
                  <code className="font-mono text-xs text-muted-foreground">{cat.color}</code>
                </div>
              </div>
              <div className="mt-3 h-2 rounded-full" style={{ background: cat.color }} />
            </div>
          ))}
        </div>
      </section>

      {/* Usage Guide */}
      <section id="usage" className="space-y-4 border-t border-border pt-8">
        <h2 className="font-serif text-2xl font-semibold tracking-tight">Verwendung in Komponenten</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="p-4 border border-border rounded-xl bg-card">
            <h3 className="font-medium mb-3">CSS Custom Properties (empfohlen)</h3>
            <pre className="bg-muted p-3 rounded text-sm overflow-x-auto"><code>{`/* In globals.css definiert */
:root {
  --primary: oklch(0.48 0.22 12);
  --dur-short: 200ms;
}

.meine-komponente {
  color: var(--primary);
  transition: color var(--dur-short) var(--ease-standard);
}

/* Bei reduced motion automatisch deaktiviert */
@media (prefers-reduced-motion: reduce) {
  .meine-komponente { transition-duration: 0.01ms; }
}`}</code></pre>
          </div>
          <div className="p-4 border border-border rounded-xl bg-card">
            <h3 className="font-medium mb-3">Tailwind Utilities (via @theme inline)</h3>
            <pre className="bg-muted p-3 rounded text-sm overflow-x-auto"><code>{`/* Farben */
bg-primary text-primary-foreground
border-border bg-card

/* Radius */
rounded-sm rounded-md rounded-lg rounded-xl rounded-2xl

/* Schatten */
shadow-sm shadow shadow-md shadow-lg shadow-xl shadow-2xl

/* Animationen */
transition-colors duration-200 ease-standard
motion-reduce:transition-none
motion-safe:animate-pulse

/* Z-Index */
z-10 z-20 z-30 z-40 z-50`}</code></pre>
          </div>
        </div>
      </section>
    </div>
  );
}