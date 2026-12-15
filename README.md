# Supplement-app

A retro-styled Next.js + React app that turns a short questionnaire into a general, educational supplement routine.
There are no accounts and no database. Answers live only in the browser tab's memory and are never sent anywhere.

> Educational information only, not medical advice. Always check with a qualified healthcare professional.

## Run it

```powershell
npm install
npm run dev      # http://localhost:3000
npm test         # recommendation-rule tests
npm run build    # static export into out/
```

## Live site (GitHub Pages)

The site is published at **https://seunobasola.github.io/Supplement-app/**.

Every push to `main` runs [.github/workflows/deploy.yml](.github/workflows/deploy.yml), which installs, runs the tests,
builds a static export and publishes it to GitHub Pages. Progress shows under the repository's **Actions** tab.

One-time setup: repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## How it works

| Where | What |
| --- | --- |
| `src/app/layout.jsx` | Page shell (header, footer, fonts, metadata), rendered on the server |
| `src/app/page.jsx` | The home route, which renders the interactive app |
| `src/components/SupplementApp.jsx` | Client component holding all answers in React state |
| `src/data/questions.js` | The 5 questionnaire steps, as data |
| `src/logic/recommend.js` | Plain, readable rules: each one gives the reason shown on the results page |
| `src/logic/validate.js` | Per-question validation messages |
| `src/components/` | Reusable React components (questionnaire, progress, choices, results) |

### Safeguards

- If someone is under 18, pregnant or trying to conceive, breastfeeding, taking prescription medication, or living
  with a diagnosed condition, the app shows a professional-review message instead of a routine.
- No dosages are given. People are pointed to the product label and a professional.
- Iron is never suggested directly, only as something to discuss after a blood test.
- Fonts are bundled locally, so the app makes no third-party network requests.
