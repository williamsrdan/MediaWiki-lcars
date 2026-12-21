# LCARS page parts: reference

Everything here is plain wikitext and HTML that MediaWiki already allows. The skin supplies the styling and,
for a few parts, a little JavaScript. Templates named below are in the starter kit
(`wiki-pages/lcars-starter-kit.xml`); you can always write the HTML directly instead.

The page **LCARS demo** in the starter kit uses every part; its source is a working example of each.

- [Page accent colour](#page-accent-colour)
- [Department bar and record bar](#department-bar-and-record-bar)
- [Opening paragraph (lede)](#opening-paragraph-lede)
- [Jump bar](#jump-bar)
- [Links](#links)
- [Tags](#tags)
- [Archive notes](#archive-notes)
- [Button grid](#button-grid)
- [Status board](#status-board)
- [Stat box (spec)](#stat-box-spec)
- [Cards](#cards)
- [Memo](#memo)
- [Note boxes](#note-boxes)
- [Caution and danger boxes](#caution-and-danger-boxes)
- [Schematics (diagrams)](#schematics-diagrams)
- [Collapsible reports](#collapsible-reports)
- [Tables](#tables)
- [Lists](#lists)
- [Filter bar](#filter-bar)
- [Timeline](#timeline)
- [Register](#register)
- [Calculators](#calculators)
- [Section anchors](#section-anchors)
- [Elbow readout](#elbow-readout)
- [Colour names](#colour-names)

---

## Page accent colour
Headings, table header bars, box edges, filter buttons and timeline lines use the page's **accent** colour.
It is orange unless the page contains a marker:

```html
<span class="dept-mark dept-blue"></span>
```

Choices: `dept-orange`, `dept-mauve`, `dept-yellow`, `dept-blue`, `dept-lavender`, `dept-red`,
`dept-green`. The marker itself is invisible. Put it anywhere on the page, usually inside the department
template. It works through CSS `:has()`.

A wrapper can also set the accent for just part of a page:

```html
<div class="lcars-red"> … everything in here uses red … </div>
```

(`lcars-orange`, `lcars-blue`, `lcars-yellow`, `lcars-mauve`, `lcars-lavender`, `lcars-red`.)

## Department bar and record bar
Two rows of pill buttons at the top of a page: departments, then the records inside the current
department.

```html
<span class="dept-mark dept-orange"></span>
<div class="dept-bar"><span class="c-orange">[[Main Page|Console]]</span><span class="c-mauve">[[Command]]</span><span class="c-blue">[[Sciences]]</span></div>
<div class="rec-bar"><span class="c-orange">[[Warp propulsion]]</span><span class="c-orange">[[Power grid]]</span></div>
```

Each button is a link wrapped in a colour span (see [Colour names](#colour-names)). The record bar is
optional and its buttons are smaller.

**Template pattern used by the kit:** `Template:Dept nav` loads a subpage by key, so each department's bar is
written once:

```
{{Dept nav|engineering}}      → shows Template:Dept nav/engineering
{{Dept nav}}                  → shows Template:Dept nav/main
```

To add a department, copy `Template:Dept nav/engineering` to a new subpage (for example
`Template:Dept nav/medical`), change the accent marker and the record buttons, and add a button for it to
every subpage's department bar.

## Opening paragraph (lede)
A larger first paragraph with an accent bar on the left.

```
{{Lede|Every system aboard needs people who understand it.}}
<p class="lede">Same thing without the template.</p>
```

## Jump bar
A row of small outlined pills that jump to sections of the page.

```html
<div class="jump">[[#history|History]][[#design|Design]][[#notes|Notes]]</div>
```

## Links
| Kind | Looks like | How |
|---|---|---|
| Internal link | blue pill | `[[Page]]` |
| Link to a missing page | mauve pill | `[[Page that does not exist]]` |
| External link | yellow pill | `[https://example.org text]` |
| Plain inline link | dotted underline, no pill | `{{L|Page|text}}` or `<span class="lk">[[Page|text]]</span>` |
| Coloured pill | any colour | `<span class="c-red">[[Page]]</span>` |

Pills never break across two lines. In long paragraphs with many links, plain links read better; keep pills
for navigation.

## Tags
Small coloured labels, usually at the start of a paragraph, to say what kind of information follows.

```
{{Tag|c}}This paragraph is canon.
```

| Key | Colour | Default label |
|---|---|---|
| `c` | orange | Fleet record |
| `b` | lavender | Technical reference |
| `r` | green | Pre-warp record |
| `x` | blue | Library analysis |
| `o` | yellow | Foreign archive |

Change the wording on the subpages `Template:Tag/c` and so on. Without the template:
`<span class="tag tag-c">Any text</span>`.

## Archive notes
Out-of-story remarks (sources, episode names, production notes) that stay hidden until the reader asks
for them.

```
The Enterprise-D was launched in 2363. {{Note|TNG "Lonely Among Us".}}
```

On any page that contains at least one note, the skin adds an **ARCHIVE NOTES: OFF/ON** button next to the
page buttons. The reader's choice is remembered in their browser. Without the template:
`<span class="ooc">text</span>`.

## Button grid
Large LCARS buttons in a responsive grid (2 columns on phones, up to 8 on wide screens). The `<small>` line
is an optional label above the title.

```html
<div class="btn-grid"><span class="c-orange">[[Warp propulsion|<small>Engineering</small>Warp propulsion]]</span><span class="c-blue">[[Star charts|<small>Sciences</small>Star charts]]</span></div>
```

Keep the spans on one line (or with nothing but spaces between them).

## Status board
A list of systems with a status readout on the right. Each row is a link.

```
<div class="status-board">[[Warp propulsion|<span>Warp drive</span><span class="st">Nominal</span>]] [[Deflector shields|<span>Shields</span><span class="st amber">Charging</span>]]</div>
```

`st` is green; `st amber` is yellow.

## Stat box (spec)
A row of small labelled values.

```
<div class="spec">
{{Spec item|Length|344 m}}
{{Spec item|Decks|15}}
</div>
```

Without the template each item is `<div><b>Label</b><span>Value</span></div>`.

## Cards
Bigger labelled values with an accent edge.

```
<div class="cards">
{{Card|Launched|2371}}
{{Card|Class|Intrepid}}
</div>
```

Without the template: `<div class="card"><span class="k">Label</span><span class="v">Value</span></div>`.

## Memo
A bulletin with a coloured top bar and a sender line.

```html
<div class="memo"><div class="from">Chief Engineer // Bulletin</div>
Text of the memo.
</div>
```

## Note boxes
```html
<div class="note">Plain note (blue edge).</div>
<div class="note warn">Warning (red edge).</div>
<div class="note idea">Idea or tip (yellow edge).</div>
<div class="note real">Real-world fact (green edge).</div>
```

## Caution and danger boxes
```
{{Caution|Do not service while the core is active.}}
{{Danger|Antimatter containment is live.}}
```

Without the templates: `<div class="caution"><b>CAUTION</b> — text</div>` and the same with `danger`.

## Schematics (diagrams)
An SVG in a framed panel with a caption.

```
{{Diagram|nacelle|Cutaway of a warp nacelle.}}
{{Diagram|nacelle|A narrower figure.|narrow=1}}
```

The file must be called `NAME.svg` (here `File:Nacelle.svg`). Without the template:

```html
<div class="diagram">[[File:Nacelle.svg|link=]]<div class="caption">Caption</div></div>
```

SVGs drawn on a black background with the colours in [Colour names](#colour-names) fit the skin best. To
upload SVGs, your wiki needs `$wgFileExtensions[] = 'svg';`.

## Collapsible reports
A box that stays closed until the reader presses its button. It uses MediaWiki's own `mw-collapsible`
feature, so it also works in other skins.

```
{{Report|Short text.}}
{{Report|Text.|open=Show details|close=Hide details}}
```

For long reports with headings, write the HTML directly:

```html
<div class="report mw-collapsible mw-collapsed" data-expandtext="Full report" data-collapsetext="Hide report">
<div class="mw-collapsible-content body">
<h4>Course</h4>
<p>Text…</p>
<h4>Aftermath</h4>
<p>Text…</p>
</div></div>
```

## Tables
**Data table** (dark rows, accent header, scrolls sideways on phones):

```html
<div class="table-wrap">
<table class="data">
<tr><th>System</th><th>Status</th></tr>
<tr><td>Warp core</td><td>Online</td></tr>
</table>
</div>
```

**Wikitables** are styled too. Their header bars use the accent colour; add a colour class to change it:

```
{| class="wikitable lcars-yellow"
! Name !! Value
|-
| class="lcars-red" | One red cell || 2
|}
```

## Lists
- Ordinary `*` bullets show as short blue vertical bars. Inside a `<div class="lcars-…">` wrapper they take that colour.
- Checklist: `<ul class="check"><li>…</li></ul>`
- Numbered procedure with large step numbers: `<ol class="proc"><li>…</li></ol>`

## Filter bar
Timelines and registers can have a row of filter buttons and a search box. The bar is filled in by the
skin's JavaScript; you only write an empty `div`:

```html
<div class="filters" data-filter="LIST-ID" data-cats="all:All;tech:Technology;contact:First contact" data-placeholder="Search"></div>
```

| Attribute | Meaning |
|---|---|
| `data-filter` | The `id` of the list it controls. |
| `data-cats` | Buttons, as `key:Label` pairs separated by `;`. Start with `all:All`. |
| `data-placeholder` | Text shown in the empty search box (optional). |

Every item in the list carries `data-cat` with one or more keys separated by spaces. An item is shown when
its `data-cat` contains the chosen key (or the key is `all`) **and** its text contains what was typed in
the search box. Several filter bars can share a page if each list has its own `id`.

## Timeline
A vertical line with dots, years and category labels. Items can carry a collapsible report.

```html
<div class="filters" data-filter="fh" data-cats="all:All;tech:Technology;contact:First contact"></div>
<ul class="tl" id="fh">
<li class="era" data-cat="tech contact"><h3>An era heading</h3></li>
<li data-cat="tech"><span class="dot"></span>
<div class="tl-head"><span class="yr">2063</span><span class="sep">–</span><span class="cat">Technology</span>{{Tag|c}}</div>
<p>Short summary of the event.</p>
<div class="report mw-collapsible mw-collapsed" data-expandtext="Full report" data-collapsetext="Hide report"><div class="mw-collapsible-content body">
<p>Longer text.</p>
</div></div>
</li>
</ul>
```

Give era headings every category key so they stay visible under any filter.

## Register
A grid of entry cards with a title, a subtitle line and label/value pairs.

```html
<div class="filters" data-filter="reg" data-cats="all:All;a:Group A;b:Group B"></div>
<div class="reg" id="reg">
<div data-cat="a">
<h3>[[NX class]]</h3>
<div class="meta">Explorer · 22nd century</div>
<dl><dt>Length</dt><dd>about 225 m</dd><dt>Crew</dt><dd>about 80</dd></dl>
</div>
</div>
```

## Calculators
Two interactive tools. Write an empty box with the right `id`, once per page; the skin builds the form.

```html
<div class="tool" id="warp-calc"></div>
<div class="tool" id="sd-calc"></div>
```

- **Warp calculator (`warp-calc`):** enter a warp factor and a distance in light-years. It shows the speed and
  travel time on two scales: the later one (speed = warp^(10/3) × c up to warp 9, then interpolated toward
  warp 10) and the older one (warp³ × c). It includes buttons for common speeds and distances.
- **Stardate converter (`sd-calc`):** converts between an Earth date and a stardate in either direction. It
  uses the common fan convention of stardate 0 at the start of 2323, rising by 1,000 a year. This is not an
  official formula.

## Section anchors
To link to a spot that is not a heading, or to give a heading a short anchor for jump bars, put an empty
span before it:

```
<span id="history"></span>
== History ==
```

## Elbow readout
The text that rotates above the search box comes from the page `MediaWiki:Lcars-readout`: one entry per
line, rotating every 3 seconds. `%CODE%` becomes a random code like `47-2918`. A single `-` hides the
readout.

## Colour names
| Name | Hex | Pill class | Accent class | Wrapper class |
|---|---|---|---|---|
| orange | `#ff9900` | `c-orange` | `dept-orange` | `lcars-orange` |
| yellow | `#ffcc66` | `c-yellow` | `dept-yellow` | `lcars-yellow` |
| blue | `#9999cc` | `c-blue` | `dept-blue` | `lcars-blue` |
| lavender | `#cc99cc` | `c-lavender` | `dept-lavender` | `lcars-lavender` |
| mauve | `#ff6666` | `c-mauve` | `dept-mauve` | `lcars-mauve` |
| red | `#cc3333` | `c-red` | `dept-red` | `lcars-red` |
| green | `#66cc99` | `c-green` | `dept-green` | — |

Use the colour variables in your own inline styles, for example `<span style="color:var(--yellow)">`.
