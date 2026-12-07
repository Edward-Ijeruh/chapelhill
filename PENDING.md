# Pending: What We Do, Our Impact, Contact

Open issues on these three pages. Source of truth: `v2_CHD Website Content Draft.docx`.

## Missing content or links (need input)

| # | Item | Where | Current state |
|---|------|-------|---------------|
| 1 | **NREIT website URL** | `/services/capital-markets/alternative-investments/nreit` | Shows "Website link to follow". Add as `website` in `src/data/whatWeDo.ts` → `products` |
| 2 | **SME.NG website URL** | `/services/capital-markets/alternative-investments/sme-ng` | Same as above |
| 3 | **Nigeria Ethical Growth Fund content** (description, ratings, terms, features, disclaimer). Not in the draft, and there is no live page for it | Investment Management → Mutual Funds, row 05 | Logo in place; row says "Fund information will be published here shortly." |
| 4 | **Mutual fund factsheets** (draft: "transfer all the factsheets as they are") | Investment Management → "Access Mutual Funds Factsheets Here" | Links to the live site's factsheets page |
| 5 | **Ghana "Investment Banking" text**: the live page repeats the Investment Management copy | `/services/international/ghana` | Copied as-is |
| 6 | **Orwell tombstone amount**: "Billion Merger with Orwell International (Oil & Gas) Nigeria Limited" (2011) | Deck slide 13; `src/data/dealCredentials.ts:252` | Shown as written in the deck |

## Asset quality

| # | Item | Note |
|---|------|------|
| 7 | Epe Resort and Spa logo is only 133×133px | Looks soft in the Investments scroller. A larger file is needed |
| 8 | Onction logo has a solid black background | It sits as a black block on the white tile. A transparent version is needed |
| 9 | Deal Credentials "AS" logo (Orwell tombstone) was a 72px WMF in the deck | Slightly soft. A better file is needed |
| 10 | No logos supplied for PT Pensions, Cornerstone, NREIT, SME.NG, Creative Catalyst | Their bands show the name set in type. The draft doesn't ask for logos; send them if wanted |

## Behaviour to be aware of

| # | Item | Note |
|---|------|------|
| 11 | Contact form uses `mailto:` | Opens the visitor's email app pre-filled to info@chapelhilldenham.com; the visitor still presses send. A real form endpoint is needed for direct delivery |
| 12 | Lagos phone differs between sources | Draft: 0700 CHAPEL HILL (0700 242 735 4455), which is what's used. The live contact page shows +234 201 330 1777 |

## Additions beyond the draft (confirm or remove)

| # | Item | Note |
|---|------|------|
| 13 | `/services` hub page and `/services/capital-markets` landing page | The draft only defines menus. These exist because the homepage "Read more" links and the navbar "Explore our services" link need a destination. Content on them is draft text only |
| 14 | NIDF / ETAFA / NIEF descriptions on Alternative Investments | The live Infrastructure & Climate page shows these as headings with Learn More links. The descriptions were taken from their linked pages |
| 15 | Navbar panel intro text | "What We Do" intro ("Financial expertise for a changing world…") predates this work. "Contact Us" intro "Lagos · Abuja · Ghana" and the panel CTA labels are UI copy, not draft text |

## Outside the three pages (not changed)

| # | Item | Note |
|---|------|------|
| 16 | Homepage What We Do cards say **Pensions / Insurance** with Lorem ipsum | Old links redirect to the renamed pages |
| 17 | Footer says **Pensions / Insurance**; Accra address outdated (Labone Office Park) | Draft gives 27A Mankralo Street, East Cantonments |
| 18 | Deal Credentials refresh scripts not in the repo | Needed if deals are updated from new decks |
