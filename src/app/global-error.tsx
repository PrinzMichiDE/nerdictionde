"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="de">
      <head>
        <title>Nerdiction - Fehler</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-background text-foreground min-h-screen flex items-center justify-center">
        <div className="max-w-md mx-auto p-6 text-center space-y-4">
          <h2 className="font-serif text-2xl font-semibold">Ein unerwarteter Fehler ist aufgetreten</h2>
          <p className="text-muted-foreground">
            Bitte lade die Seite neu oder versuche es später erneut.
          </p>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center rounded-sm border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring mx-auto"
          >
            Seite neu laden
          </button>
        </div>
      </body>
    </html>
  );
}
