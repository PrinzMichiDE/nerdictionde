# Lokale Entwicklungs-Datenbank

Für die Prüfung von Seiten, die Inhalte aus der Datenbank lesen (Reviews, Serien, News, Listen, Forum, Admin). Die Produktionsdatenbank bleibt unberührt. Alle Schritte laufen gegen einen Wegwerf-Container.

SQLite ist keine Option: `prisma/schema.prisma` nutzt den Provider `postgresql` und Felder wie `String[]` und `Json`. Eine SQLite-DB würde Schema und Migrationen mit betroffenen Tabellen umschreiben.

## 1. Wegwerf-Postgres starten

```bash
docker run -d --name nerdiction-dev-db \
  -e POSTGRES_USER=nerdiction \
  -e POSTGRES_PASSWORD=nerdiction \
  -e POSTGRES_DB=nerdiction_dev \
  -p 127.0.0.1:5433:5432 \
  postgres:17-alpine

docker exec nerdiction-dev-db pg_isready -U nerdiction -d nerdiction_dev
# erst weiter, wenn die Ausgabe "accepting connections" zeigt
```

Port 5433 statt 5432, damit ein laufender Produktions-Container (`nerdiction-db-1` aus `docker-compose.yml`) nicht gestört wird. Die Zugangsdaten gelten nur lokal für diesen Container.

## 2. `.env.local` anlegen

Datei `.env.local` im Projektordner erstellen (ist per `.gitignore` ausgeschlossen):

```dotenv
DATABASE_URL="postgresql://nerdiction:nerdiction@127.0.0.1:5433/nerdiction_dev?schema=public"
NEXT_PUBLIC_BASE_URL="http://localhost:3001"
NEXT_PUBLIC_SITE_URL="http://localhost:3001"
SESSION_SECRET="lokal-nur-fuer-dev"
```

Danach alle `FEATURE_*`-Werte aus `.env.example` übernehmen. Ohne diese Werte ist z. B. `FEATURE_REVIEW_SERIES` leer, und `/serien` antwortet mit der 404-Seite. Das ist das vorgesehene Verhalten der Seite, kein Fehler.

## 3. Tabellen anlegen

```bash
npx prisma db push
```

`prisma migrate deploy` funktioniert auf einer frischen Datenbank nicht: Die Migration `20261024010000_add_review_collections` legt einen Fremdschlüssel auf die Tabelle `TwitchUser` an, aber keine Migration erstellt diese Tabelle (Fehler 42P01). `db push` synchronisiert die Tabellen direkt aus `prisma/schema.prisma`. Für lokale Entwicklung ist das der verlässliche Weg, bis die Migrationskette repariert ist.

## 4. Testdaten

```bash
npx tsx prisma/seed.ts
```

Legt drei veröffentlichte Reviews an (Elden Ring, NVIDIA RTX 4090, Baldur's Gate 3). Die Inhalte sind englischsprachig und kurz gehalten. Sie reichen, um Listen- und Detailseiten zu prüfen. Für News-, Serien- oder Listen-Seiten fehlen Beispielinhalte; dort zeigen die Seiten ihre Leerzustände.

## 5. Dev-Server

```bash
npm run dev -- --port 3001
```

Der Server liest `.env.local` selbst. Ein zweiter Server auf demselben Port ist nicht nötig.

## 6. Aufräumen

```bash
docker rm -f nerdiction-dev-db
rm .env.local
```

Der Container enthält keine Daten, die anderswo gebraucht werden. Ein Neustart nach dieser Anleitung baut alles von vorne auf.

## Bekannte Grenzen

- Die drei Seed-Reviews decken nur die Kategorie- und Score-Anzeige ab. Bilder, Preise, Pros/Cons und YouTube-Videos in den Seeds sind leer oder nicht gesetzt.
- `prisma db push` meldet eine Warnung zur `prisma.config.ts`. Sie ist folgenlos.
- Ohne `.env.local` startet der Dev-Server trotzdem, zeigt dann aber Datenbankseiten fehlerhaft oder als 404, je nach Feature-Flag.
