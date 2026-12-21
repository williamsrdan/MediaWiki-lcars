# Changelog

## 2.2 (December 2026): first public release
- The Antonio font is now bundled with the skin (`resources/fonts/`), so the skin no longer loads anything
  from Google Fonts or other outside services.
- Plain inline links: `{{L|Page|text}}` (class `lk`) gives a dotted-underline link without the pill.
- A–Z index styles (`az-jump`, `az-list`) for long lists of pages.
- `lcars-…` wrapper divs now colour the list bullets inside them as well as headers and boxes.
- Starter kit (`wiki-pages/`): importable templates, an example sidebar and readout, a demo page using
  every page part, and a sample schematic.
- Full reference for page parts in `docs/PAGE-PARTS.md`.
- Tested on MediaWiki 1.39 and 1.47.0.

## 2.1
- All styles and scripts merged into one CSS file and one JS file inside the skin; nothing is needed in
  `MediaWiki:Common.css` or `MediaWiki:Common.js`.
- Dark styling for special pages (Preferences, Log in, Search, Upload, Recent changes and others).
- WikiEditor buttons shown as labelled text pills.
- Personal menu in the top bar; page buttons level with the search box.

## 2.0 and earlier
- Private versions built for the Starship Library Console wiki.
