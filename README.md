# Wateraily

Statische Next.js-Website für das Wateraily-Projekt.

## Lokal starten

```bash
npm install
npm run dev
```

## Build prüfen

```bash
npm run build
```

Der statische Export landet im Ordner `out/`.

## GitHub Pages Deploy

1. Repository auf GitHub erstellen und dieses Projekt pushen.
2. In GitHub unter `Settings` -> `Pages` als Source `GitHub Actions` auswählen.
3. Auf `main` oder `master` pushen.
4. Der Workflow `.github/workflows/deploy-pages.yml` baut die Seite und deployt den Ordner `out/`.

Für Projektseiten wie `https://username.github.io/wateraily/` setzt die Next-Konfiguration den passenden Basepath automatisch im GitHub-Actions-Build. Für User-/Org-Seiten wie `https://username.github.io/` wird kein Basepath gesetzt.
