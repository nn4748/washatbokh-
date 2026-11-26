# وش أطبخ؟ · What Should I Cook?

A bilingual (Arabic-first, RTL / English LTR) website prototype that turns what's in your kitchen into Saudi and Gulf dishes, then walks you through cooking them with an independent timer for every step.

## Run

```bash
npm install
npm run dev      # http://localhost:5180
npm run build    # type-check + production build in dist/
```

## Journey

Home → **My kitchen** (type ingredients with autocomplete, or pick a photo — demo) → optional preferences → **Ideas** (3–5 ranked dishes with have / missing / swaps) → **Recipe** (scaled quantities) → **Cooking mode** (one step at a time, per-step timers).

## Structure

| Path | What |
|---|---|
| `src/data/ingredients.ts` | Ingredient catalog (AR/EN names + spellings people type) |
| `src/data/recipes.ts`, `recipesMore.ts` | 22 bilingual recipes (Saudi & Gulf, Arab, international), roles, substitutes, step durations |
| `src/data/photos.ts`, `public/photos/` | Openly licensed dish photographs (Wikimedia Commons / Flickr) with credits |
| `src/data/units.ts` | Unit names (Arabic singular/dual/plural), fractions, scaling |
| `src/lib/match.ts` | Recommendation scoring and Arabic-aware ingredient search |
| `src/state/store.tsx` | App state (session storage), timers keyed per recipe step |
| `src/state/clock.tsx` | Drift-free timer clock (end timestamps), completion sound |
| `src/components/DishImage.tsx` | Dish photo with a typographic fallback card |
| `src/screens/*` | Home, Pantry, Results, RecipeDetail, Cook |
| `src/i18n/strings.ts` | All interface copy in both languages |

## Simulated / not included

- **Photo detection is a demo.** No image-recognition service is connected; the UI says so. The photo stays in the browser (object URL only) and is never uploaded or stored.
- No accounts, payments, delivery, analytics or backend. State lives in `sessionStorage` for the current tab session.
- "Lighter" is a general style tag, not a nutritional claim.

## PWA

Installable (manifest, icons, maskable icons, iOS meta) with a Workbox service worker that precaches the app shell, fonts and recipe data — the whole journey works offline after the first visit. Updates apply automatically.

## Deploy to Netlify

`netlify.toml` is included. In Netlify: **Add new site → Import from Git →** this repo (no extra settings needed), then **Site configuration → Change site name** to `washatbokh` → `https://washatbokh.netlify.app`.
Or drag the built `dist/` folder onto https://app.netlify.com/drop.

## Photos

Dish photos are real photographs under CC0 / CC BY / CC BY-SA licences, resized and cropped. Credits appear on each recipe and on the in-app **Photo credits** page (`#/credits`). Dishes without an accurate licensed photo use a typographic card instead of a stand-in image.

---
صُنع بواسطة نورة العيسى · Made by Noura Al-Issa
