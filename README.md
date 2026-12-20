# MediaWiki-lcars
An LCARS skin for MediaWiki 
# LCARS skin for MediaWiki

A fan-made MediaWiki skin inspired by the computer screens of *Star Trek*: an orange elbow frame, coloured
sidebar buttons, condensed capital lettering and pill-shaped links on a black background. It comes with a set
of page parts (department bars, stat boxes, timelines with filters, collapsible reports, schematics, warning
boxes, calculators) so you can build pages that look like a starship's library computer.

![The LCARS skin on a desktop screen](screenshots/LCARS-desktop.png)

> **This is an unofficial fan project, made with the help of Claude (Anthropic). It is not affiliated with,
> authorised by or endorsed by Paramount, CBS or any *Star Trek* rights holder.** *Star Trek* and LCARS are
> trademarks of their owners. The LCARS look was created by Michael Okuda for *Star Trek: The Next
> Generation*; this skin is only inspired by it and contains no screen artwork or other copyrighted assets.
> Please use it for non-commercial fan sites.

- **Version:** 2.2 ([changes](CHANGELOG.md))
- **MediaWiki:** 1.39 or later. Tested on 1.39 and 1.47.0.
- **Browsers:** current Chrome, Edge, Firefox and Safari. The skin uses CSS `:has()` and container queries
  (Chrome/Edge 105+, Firefox 121+, Safari 16+).
- **License:** GPL-2.0-or-later. The bundled Antonio font is under the SIL Open Font License 1.1
  (`resources/fonts/OFL.txt`).
- **Privacy:** everything is served from your own wiki. The skin makes no requests to Google Fonts or any
  other outside service.

## Contents
1. [Install](#install)
2. [The starter kit (templates and a demo page)](#the-starter-kit)
3. [Layout](#layout)
4. [Customising without editing files](#customising-without-editing-files)
5. [Colours and sizes (CSS variables)](#colours-and-sizes)
6. [Page parts](#page-parts) (full reference in [docs/PAGE-PARTS.md](docs/PAGE-PARTS.md))
7. [Special pages and the editor](#special-pages-and-the-editor)
8. [Known limitations](#known-limitations)
9. [Files](#files)
10. [Credits](#credits)

## Install
1. Put the skin in your wiki's `skins` folder **in a folder named `Lcars`**, so that `skins/Lcars/skin.json`
   exists. Either:
   - `git clone https://github.com/williamsrdan/mediawiki-skins-Lcars.git skins/Lcars`, or
   - download the ZIP from GitHub, unzip it, and rename the folder (GitHub calls it
     `mediawiki-skins-Lcars-main`) to `Lcars`. Make sure there is no extra folder level inside it.
2. Add to the end of `LocalSettings.php`:
   ```php
   wfLoadSkin( 'Lcars' );
   $wgDefaultSkin = 'lcars';   // optional: make it the default for everyone
   ```
3. Open `Special:Version` on your wiki and check that **LCARS** is listed under *Skins*.

Readers can also pick the skin themselves in *Preferences → Appearance*, or try it on any page by adding
`?useskin=lcars` to the address.

If you get a blank page or error 500 after step 2, the folder is almost always nested one level too deep
(`skins/Lcars/Lcars/skin.json`).

**Upgrading:** replace the whole `skins/Lcars` folder, then hard-refresh your browser (Ctrl+F5, or
Cmd+Shift+R on a Mac). Some unzip tools on shared hosting skip files that already exist, so check the file
dates afterwards.

## The starter kit
The skin styles ordinary wikitext on its own. The special page parts (department bars, tags, archive notes,
schematics and so on) are written with a few small templates. They are in the `wiki-pages` folder:

| File | What it is |
|---|---|
| `wiki-pages/lcars-starter-kit.xml` | All the templates below, an example `MediaWiki:Sidebar`, an example readout, and a page called **LCARS demo** that uses every part. |
| `wiki-pages/Lcars-sample.svg` | A sample schematic used by the demo page. |
| `wiki-pages/pages/*.wikitext` | The same pages as plain text files, one per page, to copy and paste by hand. |

**To import the kit:**
1. Go to `Special:Import` on your wiki (you need the *import* right; administrators have it).
2. Choose `wiki-pages/lcars-starter-kit.xml`, enter any short word as the *interwiki prefix* (for example
   `lcars`), and press **Upload file**.
3. Upload `wiki-pages/Lcars-sample.svg` with `Special:Upload`. If your wiki does not allow SVG uploads yet,
   add `$wgFileExtensions[] = 'svg';` to `LocalSettings.php`.
4. Open the page **LCARS demo**. Its source is the quickest reference for every part.

If you have shell access, `php maintenance/run.php importDump wiki-pages/lcars-starter-kit.xml` does the
same as step 2 (use `importDump.php` on MediaWiki 1.39 and 1.40).

**Careful:** the import replaces `MediaWiki:Sidebar` with the example. If your wiki already has a sidebar
you like, delete that page from the XML file first, or copy your own text back afterwards.

Templates in the kit: `Dept nav` (with example subpages `/main` and `/engineering`), `Tag` (with subpages
`/c`, `/b`, `/r`, `/x`, `/o`), `L`, `Note`, `Lede`, `Diagram`, `Caution`, `Danger`, `Report`,
`Spec item` and `Card`. Each template page explains its own use.

## Layout
- **Elbow (top left):** a rotating readout, then the search box.
- **Top bar:** the personal menu (talk, preferences, watchlist, contributions…) sits in the orange bar;
  **Log in / Log out** sits in the lavender block.
- **Page buttons** (Read, Edit, View history, Delete, Move…) sit level with the search box. Edit is orange,
  Delete is red, the rest lavender.
- **Sidebar:** coloured buttons from `MediaWiki:Sidebar`, cycling blue, mauve, yellow and orange. The
  "tools" section below them is lavender.
- **Footer:** inside the bottom orange bar.
- **Width:** the frame fills the screen on desktop. On phones (under 720 px wide) it becomes one column, with
  the sidebar buttons in two columns above the page.

![The LCARS skin on a phone](screenshots/LCARS-phone.png)

## Customising without editing files
- **Sidebar buttons:** edit `MediaWiki:Sidebar` as on any wiki. Colours are assigned automatically.
- **Elbow readout:** edit `MediaWiki:Lcars-readout`. Put one entry per line; the entries rotate every
  3 seconds. `%CODE%` becomes a random code such as `47-2918`. Set the page to a single `-` to hide the
  readout. Example:
  ```
  NCC-1701
  STARDATE 41153.7
  %CODE%
  ```
- **Your own CSS for this skin only:** put it on `MediaWiki:Lcars.css` (and scripts on
  `MediaWiki:Lcars.js`). MediaWiki loads those pages only for readers using LCARS, and they survive skin
  updates. Leave `MediaWiki:Common.css` and `MediaWiki:Common.js` for rules that should apply to every skin.
- **Tag wording:** edit the subpages of `Template:Tag` (for example change "Fleet record" to "Canon").

## Colours and sizes
All colours and the main sizes are CSS custom properties. Override any of them on `MediaWiki:Lcars.css`:

```css
:root {
	--orange: #ff9900;   /* frame, headings, Edit button, default accent */
	--yellow: #ffcc66;   /* external links, highlights */
	--blue: #9999cc;     /* internal links, bullets */
	--lavender: #cc99cc; /* buttons, tools */
	--mauve: #ff6666;    /* links to missing pages */
	--red: #cc3333;      /* danger, Delete */
	--green: #66cc99;    /* tags and status readouts */
	--panel: #111115;    /* box backgrounds */
	--line: #22222a;     /* box borders */
	--text: #ffe9c7;     /* body text */
	--muted: #8a8aa0;    /* secondary text */
	--side: 170px;       /* sidebar width */
	--bar: 30px;         /* thickness of the top and bottom bars */
	--gap: 4px;          /* gap between frame pieces */
}
```

`--accent` is the colour of headings, table header bars, box edges and filter buttons on the current page.
It is orange unless the page sets another one (see *Page accent* in the page parts reference).

## Page parts
These only affect pages that use them. The full reference, with the exact markup for each, is in
**[docs/PAGE-PARTS.md](docs/PAGE-PARTS.md)**.

| Part | How to write it |
|---|---|
| Page accent colour | `<span class="dept-mark dept-blue"></span>` (or through `{{Dept nav}}`) |
| Department and record bars | `{{Dept nav|key}}`, built from `dept-bar` / `rec-bar` and coloured `c-…` spans |
| Opening paragraph | `{{Lede|text}}` or `<p class="lede">` |
| Jump bar of section links | `<div class="jump">[[#id|Label]]…</div>` |
| Pill links, coloured pills | `[[Page]]`, `<span class="c-red">[[Page]]</span>` |
| Plain inline link | `{{L|Page|text}}` |
| Tags | `{{Tag|c}}` … five colours |
| Archive notes (hidden until switched on) | `{{Note|text}}` |
| Button grid | `<div class="btn-grid">` with `c-…` spans |
| Status board | `<div class="status-board">` |
| Stat box | `<div class="spec">` + `{{Spec item|Label|Value}}` |
| Cards | `<div class="cards">` + `{{Card|Label|Value}}` |
| Memo | `<div class="memo"><div class="from">…</div>…</div>` |
| Note boxes | `<div class="note">`, `note warn`, `note idea`, `note real` |
| Warning boxes | `{{Caution|text}}`, `{{Danger|text}}` |
| Schematic | `{{Diagram|file name|caption}}` |
| Collapsible report | `{{Report|text}}` |
| Data table | `<table class="data">` inside `<div class="table-wrap">` |
| Coloured wikitable headers | `{| class="wikitable lcars-blue"` and others |
| Checklist, numbered procedure | `<ul class="check">`, `<ol class="proc">` |
| Timeline with filters | `<div class="filters">` + `<ul class="tl">` |
| Register with filters | `<div class="filters">` + `<div class="reg">` |
| Warp-speed calculator | `<div class="tool" id="warp-calc"></div>` |
| Stardate converter | `<div class="tool" id="sd-calc"></div>` |

![Boxes and notes](screenshots/LCARS-boxes.png)

## Special pages and the editor
- Preferences, Log in, Create account, Search, Upload, Recent changes, Watchlist, history, differences, file
  lists and the admin forms all use dark controls: black text boxes, dark drop-down lists, lavender pill
  buttons (the main action orange, dangerous actions red) and pill-shaped tabs.
- **WikiEditor** (the 2010 wikitext editor): the toolbar is black with an orange stripe, and its icon
  buttons are replaced by labelled text pills coloured by type. Labels come from each button's tooltip, so
  buttons added by other extensions (for example Cite and MsUpload) are labelled automatically.
- The **save box** is dark: Save is orange, Preview and Show changes lavender, Cancel red.
- **MsUpload**'s drop zone, if installed, is a dashed lavender outline.

![The edit page](screenshots/LCARS-edit-page.png)

## Known limitations
- VisualEditor, Echo notifications, MobileFrontend and other extensions with their own panels have not
  been styled individually. They work but may show their default light styling.
- There is no light mode; the skin is a dark screen by design.
- The page parts need a browser that supports CSS `:has()`; older browsers show them with the default
  orange accent and simpler layouts.

## Files
| Path | Purpose |
|---|---|
| `skin.json` | Registers the skin and its resources |
| `templates/skin.mustache` | Page layout |
| `resources/lcars.css` | All styling: frame, content, special pages, editor, page parts |
| `resources/lcars.js` | Elbow readout, labelled editor buttons, archive-notes switch, filters, calculators |
| `resources/fonts/` | Antonio web fonts and their licence |
| `i18n/` | Interface messages (`lcars-readout` is the default elbow readout) |
| `wiki-pages/` | Starter kit: templates, example pages, sample schematic |
| `docs/PAGE-PARTS.md` | Reference for every page part |
| `screenshots/` | Images used in this README |

## Credits
- Design inspired by LCARS, created by Michael Okuda for *Star Trek*.
- Skin by WRD, built with Claude (Anthropic).
- Font: [Antonio](https://github.com/googlefonts/antonioFont) by Vernon Adams and contributors, SIL Open
  Font License 1.1.
- Licence: GPL-2.0-or-later (see `LICENSE`).
