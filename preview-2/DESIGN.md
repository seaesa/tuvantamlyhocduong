---
name: Góc Lắng Nghe (Lịch bloc)
description: School-psychology counselling for THCS–THPT families, built as a Vietnamese tear-off wall calendar printed in black and red ink.
colors:
  wall: "#e7eae8"
  wall-deep: "#dde1de"
  paper: "#fbfbf8"
  paper-under: "#f1f1ec"
  ink: "#141414"
  ink-soft: "#4a4d4a"
  rule: "#c9ccc8"
  rule-strong: "#9b9e9a"
  red: "#c8201c"
  red-deep: "#a3161a"
  red-tint: "#fbe9e8"
  gold: "#f3d27a"
  footer-cream: "#fde9c8"
  ok-green: "#1f7a45"
typography:
  calendar-numeral:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "clamp(8rem, 15vw, 12.5rem)"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.07em"
    fontFeature: "tnum"
  sheet-numeral:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "5rem"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.06em"
    fontFeature: "tnum"
  display:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 5.2vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 3.1rem)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "1.22rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "tnum"
  prose:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 400
    lineHeight: 1.75
  label-caps:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "0.88rem"
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: "0.08em"
rounded:
  none: "0px"
  dot: "50%"
spacing:
  hair: "4px"
  u: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  sec-head: "48px"
  section: "96px"
  section-mobile: "64px"
components:
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 22px"
    height: "48px"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-red:
    backgroundColor: "{colors.red}"
    textColor: "#ffffff"
    rounded: "{rounded.none}"
    padding: "12px 22px"
    height: "48px"
  button-red-hover:
    backgroundColor: "{colors.red-deep}"
    textColor: "#ffffff"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "12px 22px"
    height: "48px"
  button-ink-hover:
    backgroundColor: "{colors.red}"
    textColor: "{colors.paper}"
  button-small:
    padding: "8px 14px"
    height: "40px"
  sheet-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "20px"
  calendar-sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "16px 32px 28px"
  calendar-board:
    backgroundColor: "{colors.red-deep}"
    textColor: "{colors.gold}"
    typography: "{typography.label-caps}"
    height: "64px"
  chip-who:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "5px 6px"
  chip-who-selected:
    backgroundColor: "{colors.red}"
    textColor: "#ffffff"
  filter-pressed:
    backgroundColor: "{colors.red}"
    textColor: "#ffffff"
    padding: "10px 18px"
    height: "44px"
  input-admin:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "10px 12px"
  dock:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    height: "48px"
  footer-backboard:
    backgroundColor: "{colors.red-deep}"
    textColor: "{colors.footer-cream}"
    padding: "64px 0 120px"
---

# Design System: Góc Lắng Nghe (Lịch bloc)

## Overview

**Creative North Star: "The Tear-Off Wall Calendar"**

The whole site is a Vietnamese lịch bloc hung on a whitewashed wall: a red backboard lettered in gold, a pad of thin paper sheets printed in two inks, black and red, with hairline rules, perforations and the torn stubs of yesterday's pages. Every unit of content is a dated sheet. The home sheet shows today's real solar date as a giant numeral with its weekday and lunar date; posts carry solar date, lunar date and reading time; services carry their duration as the big numeral; credentials carry their year. The registration form is the "Ghi chú hôm nay" box written on today's sheet, and sending it tears the sheet off.

Density is print-like and calm: one sans family in three weights, tabular numerals everywhere, square corners, rules instead of fills, and no decoration the physical calendar would not have. Red is ink, not paint. It marks actions, the selected state, Sundays and errors, and nothing else.

**Key Characteristics:**
- Whitewash wall ground, off-white paper sheets, near-black ink, one red, red-and-gold backboard for the header-of-the-calendar and the footer.
- Giant tight-tracked numerals (date, duration, year, step number) are the primary graphic device.
- Square everything; hairline and 2px ink rules carry structure.
- Flat paper; the only depth is the offset edge of the sheet stack beneath today's sheet.
- One motion moment: the sheet tearing off on submit.

## Colors

Two printing inks on paper, against a whitewashed wall, with the calendar's red-and-gold backboard as the only coloured surface.

### Primary
- **Calendar Red** (red): the second printing ink. Primary buttons, the nav CTA, the "Ghi chú hôm nay" label, the current nav item, selected chips/filters/segments, Sunday numerals, post category labels, list markers, error text, focus rings, form caret and accent-color.
- **Backboard Red** (red-deep): the calendar's hanging board and the site footer; also the hover/pressed state of Calendar Red buttons.

### Secondary
- **Gold Leaf** (gold): lettering on the backboard only (calendar board title, footer links and headings, admin bar). Never on paper.
- **Footer Cream** (footer-cream): running text on the red footer.

### Neutral
- **Whitewash** (wall): page ground, sticky header, mobile nav panel, perforation holes.
- **Shaded Whitewash** (wall-deep): alternating section bands and filter hover.
- **Sheet Paper** (paper): every card, sheet, panel and form surface.
- **Under-Sheet** (paper-under): the sheet visible beneath today's sheet in the stack.
- **Printing Black** (ink): text, 1–2px structural rules, outline buttons, the contact dock, toast.
- **Soft Ink** (ink-soft): secondary text, metadata, placeholders, lead paragraphs.
- **Hairline** (rule): sheet borders and inner hairlines; ruled lines in the note textarea.
- **Pencil Rule** (rule-strong): form underlines, dashed ticket/perforation lines, idle status dot.
- **Selected Row Tint** (red-tint): admin table selected row, paired with a 4px red inset bar.
- **Open Green** (ok-green): the "đang trong giờ" status dot only (dock uses a lighter #39c27a on black).

### Named Rules
**The Two-Inks Rule.** Content is printed in black and red only. Red is reserved for actions, the selected state, Sundays and errors; if red marks something else, it is wrong.

**The Gold-On-Board Rule.** Gold appears only on the red backboard surfaces (calendar board, footer, admin bar).

## Typography

**Display Font:** Be Vietnam Pro (with system-ui, sans-serif), self-hosted, weights 400/600/800 only.
**Body Font:** Be Vietnam Pro.

**Character:** One Vietnamese-native grotesk doing everything, the way a calendar printer would set it: huge 800-weight numerals tracked hard negative, bold headings, plain 400 text, 600 for labels and data.

### Hierarchy
- **Calendar Numeral** (800, clamp(8rem, 15vw, 12.5rem); 7.5rem ≤640px; line-height .86): today's date on the hanging calendar only.
- **Sheet Numeral** (800, 4.2–5rem, up to 9rem on the lead post and 8rem on the article head; line-height .85–.9; tracking -.06em): post day, service duration, step counter, empty-state number. Credential years use 3.2rem.
- **Display** (800, clamp(2.6rem, 5.2vw, 4.5rem), line-height 1): page h1; article h1 uses clamp(2.2rem, 4.4vw, 3.6rem).
- **Headline** (800, clamp(2rem, 3.6vw, 3.1rem), line-height 1.08): section h2, balanced wrap.
- **Title** (800, 1.08–1.45rem): card and sheet headings.
- **Lead** (400, 1.22rem, line-height 1.55, Soft Ink, max 46ch).
- **Body** (400, 17px / 16px ≤640px, line-height 1.6, tabular numerals globally). Article prose 1.1rem / 1.75, max 68ch.
- **Label Caps** (800, .82–.92rem, tracking .06–.22em, uppercase): calendar month bar, sheet top bars, note title, backboard lettering, footer headings, table headers. These are printed calendar furniture, attached to a sheet edge.

### Named Rules
**The Three-Weights Rule.** 400, 600 and 800 only; no other family, no italic display, no system display face.

**The Tabular Rule.** `font-variant-numeric: tabular-nums` is set on body; every date, time and count lines up.

## Layout

A print grid of `--u: 8px`. Section rhythm: 96px block padding (12u), 64px ≤640px. Section heads are a two-column grid (heading left, explanation right, 52ch) closed by a 2px ink rule, 24px padding and 48px gap below; single column ≤900px. Container: `min(1240px, 100% - 48px)`. Component interiors step in 4px (10, 12, 14, 20, 28px are common), so the 8px grid governs sections and gaps between sheets, not every inner padding.

Hero: copy left, hanging calendar right (`minmax(0,1fr) minmax(0,600px)`, 64px gap), padding 20px (2.5u) top and 96px bottom; ≤1080px it stacks with the calendar capped at 620px, ≤640px padding becomes 32px/64px.

Grids of sheets: 3 columns (signs "month" grid, posts, credentials), 4 (steps), 2 (services), collapsing to 2 at 900px and 1 at 640px. The signs grid is a shared-border month grid (cells share 1px ink lines). Feature/expert splits are 5fr/7fr. Breakpoints: 1080px, 900px, 640px. On mobile the contact dock becomes a full-width bottom bar.

## Elevation & Depth

Flat paper on a flat wall. Depth is conveyed by stacking, rules and tone, never by drop shadows.

### Shadow Vocabulary
- **Sheet stack edge** (an absolutely positioned under-sheet, `inset: 6px -4px -6px 4px`, Under-Sheet fill, 1px Hairline border): the only "shadow", beneath today's calendar sheet.
- **Status halo** (`box-shadow: 0 0 0 4px rgba(31,122,69,.18)`): ring around the open-hours dot.
- **Underline thickening** (`box-shadow: 0 1px 0 var(--red)`): focused note-form row.
- **Row marker** (`box-shadow: inset 4px 0 0 var(--red)`): selected admin table row.

### Named Rules
**The Stack-Edge-Only Rule.** No blurred or offset drop shadows. If a surface needs to read as lifted, it is a sheet on a stack, drawn as a second sheet.

## Shapes

Square corners throughout (`border-radius: 0`, set explicitly on buttons and inputs); the only round shapes are the 9–10px status dots. Structure is drawn with rules: 1px Hairline around sheets, 1px ink for internal dividers, 2px ink for section heads, sheet top bars, outline buttons and segmented controls. Calendar materials are literal: a radial-gradient perforation strip, dashed "ticket" lines at the foot of post and service sheets, ruled lines inside the note textarea, grey rings on the backboard, and the torn stubs raster (`assets/img/cal-stubs.webp`, code-rendered, provenance recorded). Admin statuses are drawn by stroke: solid ink border = new, dashed ink border = contacted, a sawtooth clip-path torn edge in grey = done; drafts dashed grey, published solid ink.

## Components

### Buttons
Blunt, printed, square.
- **Shape:** square (0px), 2px border, min-height 48px, 800 weight, icon gap 10px.
- **Outline (default):** transparent with ink border and text; hover fills ink with paper text.
- **Red:** the action ink; hover Backboard Red. Used for the primary action and submit ("Xé tờ này gửi chuyên gia", full width 54px inside the note form).
- **Ink:** black fill; hover turns red.
- **Small:** 40px, 8px 14px, .92rem.
- **Transitions:** background/color/border 150ms.

### Chips (audience "Tư vấn cho")
- **Style:** radio-backed labels in one wrapping row, each `flex: 1 1 auto` with 4px gaps, 1px ink border, .8rem 600, 5px 6px padding, centred, no wrap.
- **State:** hover Whitewash fill; checked Calendar Red fill with white text; keyboard focus 3px red outline.

### Filters and Segments
A single 2px ink box divided by 1px ink lines; buttons on paper, 600 weight, ≥40–44px tall. Pressed state is a Calendar Red fill with white text. Full-width with equal buttons ≤640px.

### Cards / Containers (Sheets)
- **Corner Style:** square.
- **Background:** Sheet Paper on Whitewash.
- **Border:** 1px Hairline; post sheets darken to ink on hover and underline their title (2px, offset 4px).
- **Anatomy:** a date or numeral block separated by a 1px ink rule (top on posts, left 148px column on services, top with 2px rule on credentials), a body with 16–24px padding, and a dashed-rule "ticket" foot carrying provenance (lunar date, reading time, format, price). The lead post spans the row as 5fr/7fr with a 9rem day.
- **Shadow Strategy:** none (see Elevation).

### Inputs / Fields
- **Note form (public):** borderless fields on a 1px Pencil Rule underline; label inline to the left (stacked ≤640px); focus turns the underline red and thickens it by 1px; invalid rows keep a red underline with 600-weight red message. Name and phone share a two-column row (20px gap), one column ≤640px. The message textarea is ruled every 32px and grows with content up to 220px. Consent is .82rem Soft Ink with an 18px checkbox.
- **Admin fields:** 1px ink box on white, 10px 12px, square; focus is a 3px red outline.
- **Search:** borderless input on a 2px ink underline that turns red on focus.

### Navigation
Sticky Whitewash header, 76px, closed by a 2px ink rule. Links 600 weight, 10px 14px; hover draws a 3px underline from the centre (scaleX, 200ms); current page is red with the underline fixed. The CTA is a red block, deepening on hover. ≤900px a bordered "menu" toggle opens a full-width stacked panel with hairline separators and a full-width red CTA.

### Hanging Calendar (signature)
Backboard Red board (64px) with gold tracked caps title and two grey hanger rings; torn stubs raster; a stack of today's sheet over an under-sheet. The sheet has a month/year bar (2px ink rule), the giant date numeral with the weekday block to its right (weekday at 2rem, then the lunar date line "Âm lịch …" with the lunar day/month in 600 ink and the can-chi year, then counselling hours or "Nghỉ tư vấn"), closed by a 1px ink rule, then the 2px-ink-boxed "Ghi chú hôm nay" note holding the registration form. Sundays turn numeral and weekday red. On submit the live sheet tears off (700ms, `cubic-bezier(.5,0,.75,0)`, rotate to -14deg and lift away while fading); with reduced motion it does not move.

### Contact Dock
Fixed ink bar bottom-right: hours status with a dot, Zalo, Messenger, and a red "Gọi" cell, 48px tall, separated by dark rules. It tucks away (translateY + fade, 250ms) when not needed; ≤640px it spans the bottom edge with equal cells and hides the status and number.

### Footer and Admin Bar (backboard)
Backboard Red surfaces with gold headings/links and cream text; footer headings are tracked caps, the closing note sits above a translucent gold rule. The admin bar repeats the board, with gold outline buttons that fill gold on hover and tabs marked by a 4px gold underline with paper text.

## Do's and Don'ts

### Do:
- **Do** give every piece of content a date or numeral block in 800 weight, tracked -.06em, and a dashed-rule foot that states its provenance.
- **Do** keep red for actions, selection, Sundays and errors; the selected state is always a solid Calendar Red fill with white text.
- **Do** draw structure with 1px Hairline and 1px/2px ink rules on square sheets.
- **Do** show real dates: solar from the clock, lunar via `assets/js/lunar.js`, with weekday and can-chi year.
- **Do** respect `prefers-reduced-motion`: the tear is the only motion moment and it stops.
- **Do** use a 3px red focus outline (3px offset) on every interactive element.

### Don't:
- **Don't** round corners or add drop shadows; the sheet stack edge is the only depth.
- **Don't** use a second typeface or weights other than 400/600/800.
- **Don't** put gold on paper or red on large decorative areas outside the backboard.
- **Don't** add tilts, tape or skeuomorphic texture beyond the calendar's own materials (perforations, stubs, ruled lines, hanger rings).
- **Don't** add motion beyond state transitions (150–250ms) and the tear.
