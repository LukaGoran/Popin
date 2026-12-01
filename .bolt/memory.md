# Project memory

## Product intent & audience

- Electrical-services website for Dario Semeder (IČO: 60485515, not a VAT payer), targeting Czech customers in Prague.
- Language: Czech.
- Live site: `semeder.workspace-sosceskybrod.cz/Final/`

## Brand personality & voice

- Professional, trustworthy, clean electrical-services presentation.
- Czech-language copy throughout; user provides exact text to use verbatim.

## Visual design & UX direction

- Modern, minimalist price-list layout: two-column on desktop, single-column on mobile.
- Prices visually distinct from service names; clear typography, generous spacing.
- Subtle visual details: thin separators, subtle shadows, small Lucide icons.
- Must preserve existing site's color palette and visual identity — new sections should look native, not like a separate template.
- `.bolt/prompt` contains global design and stack instructions (Tailwind, Lucide, `@/` alias) — not duplicated here.

## Decisions, constraints & rationale

- **Critical constraint:** User wants surgical/targeted updates only — never rebuild the whole site, never alter navigation, existing sections, images, contact info, or functionality.
- Specific requested changes: replace "Těšíme se na spolupráci" section with a professional price list (exact Czech text and prices provided); add Dario Semeder / IČO / non-VAT-payer info block below; remove "Volejte Po-Pá: 8:00–18:00" and "Odpovídáme do 24 hodin" without replacing them with any hours/deadlines; keep phone and email visible.
- **Project state issue:** Current workspace is an empty Vite-React starter template — does not contain the live website's source code. Cannot scrape live site; user must provide the original project/code or run the request in the project that contains the actual site files.

## Open questions & assumptions

- Actual website source code is not yet present in this project — needs to be imported or pasted before any targeted edits can be made.
- Existing color palette, fonts, and component styles are unknown until the real site code is available.
- Assumption: once the original project files are loaded, only the specified section and the two time-related strings should be modified.