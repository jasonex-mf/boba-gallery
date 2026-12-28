# Boba Gallery

A photo gallery of drinks from boba shops in the US. Browse every drink on the
home page, one shop at a time at `/shops/<shop>`, or a single drink at
`/drinks/<id>`. Visitors' favorites are saved in their own browser.

There is no database. Shops and drinks are lists in the code, updated by hand
from each shop's official US menu.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Before you push a change, run:

```bash
npm run lint
npm test
npm run build
```

## Update a menu

1. Compare the shop's official US menu with its drinks in `lib/drinks.ts`.
2. Add new drinks, and set each drink's `status`:
   - `current`: on the menu now
   - `seasonal`: on the menu for a limited time, shown with a "Seasonal" label
   - `discontinued`: no longer sold, so hidden from the gallery
3. Set the shop's `lastVerified` in `lib/shops.ts` to the date you checked, such
   as `"2026-12-25"`. The site shows it as "Menu checked December 2026".

## Add a drink

Copy an existing entry in `lib/drinks.ts` and change every field.

- `id` must be unique, using lowercase letters, numbers and hyphens. It is the
  drink's page address and how favorites are saved, so don't change it later.
- `shopSlug` must match a shop in `lib/shops.ts`.
- `tags` help search, similar drinks and the flavor filters. The words behind
  each flavor are in `lib/flavors.ts`.
- `menuUrl` is the official page that lists the drink.
- `imageUrl` can be `""` if there is no photo. The card then shows "Photo coming
  soon".
- Write the description in your own words: one sentence of 50 to 90 characters
  about the flavor and what's in it.
- Add two short sentences (80 to 160 characters) under the same `id` in
  `lib/drink-details.ts`. They appear on the drink's own page.

If the photo is on a website the gallery hasn't used before, add that website to
`images.remotePatterns` in `next.config.ts`. Gong cha's entry allows only one
folder, so a photo from another folder on that website needs its own entry.

## Add a shop

Add the shop to `lib/shops.ts`, then add at least one of its drinks. Set
`lastVerified` once you have checked them against the shop's menu; `npm test`
fails without it. The shop's page and filter appear automatically.

## Site address

Link previews and `/sitemap.xml` need the site's public address. On Vercel the
production domain is used automatically. Anywhere else, set `SITE_URL`, such as
`https://example.com`, when you build.

## Find broken links

```bash
node scripts/check-links.ts
```

This needs Node 24.2 or later. It checks the photo and menu links of every drink
shown in the gallery and lists two kinds of problem:

- **Broken:** the page or photo is gone. Find the new link on the shop's website
  and update `lib/drinks.ts`. If the drink is gone too, set its `status` to
  `discontinued`.
- **Could not check:** the website blocked the check, had an error or didn't
  answer. Open the link yourself. If it works, there is nothing to fix.

Nothing runs this for you, so it's worth running whenever you update a menu.
