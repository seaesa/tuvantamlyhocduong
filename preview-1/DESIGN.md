---
name: Góc Lắng Nghe
description: School-psychology counselling for Vietnamese families, built from notebook labels on cobalt wrap paper.
colors:
  cobalt: "#1d4fb8"
  cobalt-deep: "#163f94"
  cobalt-ink: "#0d2d75"
  sky: "#dbe6ff"
  yellow: "#ffd23f"
  yellow-frame: "#e0ad00"
  pink: "#ff6b8a"
  pink-hover: "#ff859f"
  pink-soft: "#ffe3e9"
  ink: "#1b2340"
  ink-hover: "#2b3561"
  ink-2: "#47507a"
  line: "#9aa6c9"
  paper: "#ffffff"
  cream: "#eef2fa"
  footer-text: "#c9d0ea"
  ok: "#1f7a4d"
  err: "#b3123a"
typography:
  display:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 5vw, 4.4rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.4vw, 3.4rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 2.2vw, 1.85rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "tnum"
  lead:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 800
    letterSpacing: "0.02em"
  hand:
    fontFamily: "Patrick Hand, Be Vietnam Pro, cursive"
    fontSize: "1.55rem"
    fontWeight: 400
    lineHeight: 1.2
rounded:
  sm: "12px"
  md: "20px"
  lg: "32px"
  frame: "22px"
  button: "16px"
  button-sm: "10px"
  input: "10px"
  pill: "999px"
spacing:
  label-inset: "12px"
  frame: "clamp(22px, 3vw, 34px)"
  gutter: "28px"
  row: "36px"
  field-block: "clamp(64px, 9vw, 120px)"
  page-edge: "24px"
components:
  button-pink:
    backgroundColor: "{colors.pink}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "16px 26px"
    height: "52px"
  button-pink-hover:
    backgroundColor: "{colors.pink-hover}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.button}"
    padding: "16px 26px"
    height: "52px"
  button-ink-hover:
    backgroundColor: "{colors.ink-hover}"
  button-white:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "16px 26px"
  button-white-hover:
    backgroundColor: "{colors.sky}"
  chip:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.cobalt-ink}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  chip-yellow:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  label:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.label-inset}"
  label-tab:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "6px 18px"
  form-field:
    textColor: "{colors.cobalt}"
    typography: "{typography.hand}"
  nav-link-current:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "10px 14px"
  dock:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "8px 8px 8px 16px"
  admin-input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.input}"
    padding: "10px 12px"
---

# Design System: Góc Lắng Nghe

## Overview

**Creative North Star: "Nhãn vở & giấy bao vở" (the notebook label on cobalt wrap paper)**

Every Vietnamese family knows the ritual: cover the exercise book in cobalt dotted wrap paper, stick a white label on the front, write the child's name on the dotted line. This system builds the whole site out of that object. Pages are full-bleed colour fields (cobalt, yellow, white, cream) carrying a faint dot pattern like wrap paper; content sits on white labels with rounded corners and a coloured dashed frame inside; the consultation form is a label the parent fills in, with entries rendered in a handwriting face on dotted rules.

The mood is calm, familiar and a little playful, never clinical and never alarmist. Density is moderate: big headlines, generous section padding, labels laid out on a 12-column inventory grid. Depth comes from colour and outline, never from shadow. Motion is limited to one entrance (the hero label "sticks" onto the page) and soft state transitions.

All expert data (name, degrees, years of experience, timeline, credentials), the hotline number, Zalo and Messenger links, the email address, office hours, blog posts and the admin password are **placeholders**. The monogram block ("Ảnh chân dung sẽ đặt ở đây") stands in for a portrait that has not been supplied. Replace them before launch; never present them as real.

**Key Characteristics:**
- Page-scale colour fields with a 40px dot pattern, not boxed sections on a neutral page.
- White rounded labels with an inner dashed frame, the single container motif.
- Handwriting face (Patrick Hand) only for "written-in" content: form entries, filled facts, years, quotes.
- Outline-only depth: inset 2px rings and dashed or dotted borders, no drop shadows.
- Pink is reserved for action and active state.
- Tabular numerals everywhere.

## Colors

Saturated school-supply primaries (cobalt, yellow, pink) over white and a cool cream, with a deep navy ink for text.

### Primary
- **Wrap-Paper Cobalt** (cobalt): the dominant field colour (hero, header, steps, article heads, admin bar), the default label frame colour, and the colour of handwritten entries and icons on white. Darker shades: **Cobalt Deep** (mobile nav sheet) and **Cobalt Ink** (text on sky chips).
- **Sky Wash** (sky): lead text on cobalt, chip backgrounds, blockquote background, scrollbar track, white-button hover.

### Secondary
- **Label Yellow** (yellow): the label tab, numbered step discs, the yellow field, yellow chips, the success reference code, `::selection`, quick-contact hover. On white, a yellow frame uses **Yellow Frame** (yellow-frame) because the bright yellow is too pale as a dashed line.

### Tertiary
- **Action Pink** (pink): primary buttons, the nav CTA, the call button, selected chips, the active nav ring, focus outlines, form focus underline, caret. Hover lifts to **Pink Hover**. **Pink Soft** carries notices and the selected admin row.

### Neutral
- **Notebook Ink** (ink): body text, ink buttons, the footer field, toasts. **Ink Hover** on ink-button hover.
- **Faded Ink** (ink-2): secondary text, meta, form notes.
- **Ruled Line** (line): dotted fill-in rules, inactive chip outlines, admin input rings.
- **Paper** (paper): labels, white field, inputs. **Cream** (cream): page background and the cream field.
- **Footer Text** (footer-text): body copy on the ink footer.
- **Status**: ok green and err crimson for validation; admin status pills use soft green #d7f0e2 / #0f5132 for done or published.

### Named Rules
**The Pink Means Act Rule.** Pink appears only where something can be pressed or is currently selected or focused: buttons, CTA, call link, checked chip, current nav ring, focus outline. It is never a decorative fill or a heading colour.

**The Colour Field Rule.** Colour changes happen at page scale: a section is a full-width cobalt, yellow, paper or cream field. Don't tint individual cards to create variety; vary the label frame colour instead.

## Typography

**Display Font:** Be Vietnam Pro (with system-ui, sans-serif), self-hosted at 400, 600, 800 with Vietnamese subsets
**Handwriting Font:** Patrick Hand (with Be Vietnam Pro, cursive), self-hosted at 400

**Character:** A sturdy, friendly Vietnamese-native grotesque at heavy weight does all the talking; a handwriting face appears only where someone would write on the label.

### Hierarchy
- **Display** (800, clamp 2.6–4.4rem, 0.98): hero and page-head h1 only, tight tracking (-0.035em). Article heads use clamp 2.2–4.2rem with a 20ch measure.
- **Headline** (800, clamp 2–3.4rem, 1.1): section h2 inside a field head, max 760px wide.
- **Title** (800, clamp 1.4–1.85rem): service and card titles; post cards 1.35rem, timeline and credential titles 1.15–1.2rem.
- **Body** (400, 17px, 1.6): all running text with tabular numerals. Article prose is 1.12rem / 1.75 at 70ch.
- **Lead** (400, 1.15rem; hero lead clamp 1.1–1.35rem, 34ch): field-head intros at 62ch.
- **Label** (800, 0.92rem, 0.02em): label tabs, dock links, small buttons. Field labels in the form are 600.
- **Hand** (Patrick Hand 400, 1.55rem in inputs, 1.35–2rem elsewhere, cobalt): form input values, filled facts, credential years, blockquotes, empty-state and success lines.

### Named Rules
**The Written-In Rule.** Patrick Hand is the ink a person writes onto a label. Use it for values, answers, years and quotes; never for headings, navigation, buttons or body paragraphs.

**The Three Weights Rule.** Be Vietnam Pro ships at 400, 600 and 800 only. Headings are 800, captions and nav 600, text 400. The stylesheet's 700 (chips, filters, tabs in admin) resolves to the 800 file; don't add new weights expecting a distinct cut.

## Layout

Content sits in a 1200px wrap with a 24px page edge (`min(1200px, 100% - 48px)`). Sections are full-bleed fields with vertical padding clamp(64px, 9vw, 120px); the hero is clamp(40–72px) top and clamp(72–120px) bottom. A section opens with a field head (h2 plus lead, 16px gap, 36–56px below).

Grids: a 12-column inventory (36px row gap, 28px column gap) for mixed label sizes (7+5, 4+8 spans); three-up grids for signs, credentials and posts, collapsing to two below 900–960px and one below 560–620px; the blog lead post spans the full row; four-up steps fall to two at 900px and one at 520px; two-column splits collapse at 860px. The hero is 1.05fr / 0.95fr, stacking at 960px. Main nav collapses into a cobalt-deep sheet at 900px.

The quick-contact block sits in the hero flow (status line plus outline pills); the fixed dock stays tucked until the hero leaves view. On mobile (≤720px) the dock becomes a one-row bar 10px from the edges, and the footer carries 150px of bottom padding so the dock never covers footer content (136px on desktop).

## Elevation & Depth

The system is flat. Depth is conveyed by colour fields, tilt and outline: labels sit on fields as white shapes, and a label placed on a white or cream field gets a 2px inset ring in the line colour so its edge reads. The only box-shadow in use draws outlines (inset rings) or the live-status halo on the dock dot.

### Named Rules
**The Stuck-On Rule.** Labels are stuck flat onto paper. No drop shadows, no floating cards, no shadow on the dock. If an edge needs definition, use an inset 2px ring or a dashed frame.

**The Slight Tilt Rule.** A label may be rotated between -3° and 1.5° to feel hand-placed (hero -3°, profile 1.5°, teaser -2°). Use it on at most one or two labels per screen; grids of labels stay straight. On narrow screens the hero tilt halves to -1.5°.

## Shapes

Generously rounded: labels 32px, inner frames 22px, list tiles, tables and panels 20px, notices 12px, buttons 16px (10px small), admin inputs 10px; chips, tabs, nav links, filters, status pills and the dock are full pills. The recurring silhouette is a rounded white rectangle with a 4px dashed frame inset 12px. Rules are drawn as 3px dotted lines (fill-in rows, timeline, post meta, footer note) and become solid pink on focus or crimson on error. Step disc numbers are circles.

## Components

### Buttons
Chunky and plain, like a stamped school sticker.
- **Shape:** gently rounded (16px), min-height 52px, 800 weight, 1.05rem.
- **Primary (pink):** pink fill, ink text; the one action per view (submit, register).
- **Ink / White / Ghost:** ink fill with white text on light fields; white fill on cobalt; ghost is an inset 2px currentColor ring on cobalt.
- **Hover / Active:** background shifts over 0.35s on the system ease; active nudges down 1px and scales to 0.99. Disabled or busy drops to 55% opacity.
- **Small:** 8px 14px, 38px tall, 10px radius (admin).

### Chips
- **Style:** pill, 700 weight, 0.9rem; sky with cobalt-ink text by default, yellow or white variants for meta on services and articles.
- **Choice chips (who is this for, blog filters, admin segments):** white with a 2px line ring, cobalt ring on hover, solid pink when checked or pressed; admin segments use ink when pressed.

### Labels (signature container)
- **Corner Style:** 32px outer, 22px frame.
- **Background:** paper, 12px inset to a 4px dashed frame in cobalt (default), yellow-frame, ink or pink variants.
- **Shadow Strategy:** none; inset ring on light fields (see Elevation).
- **Internal Padding:** clamp(22px, 3vw, 34px) inside the frame.
- **Tab:** an optional yellow pill straddling the top edge (centred or 28px from the left) naming the label itself, as the printed banner on a real nhãn vở does: the registration label, the profile, the admin login. One per label, never above a section heading.
- **Post cards** are labels: on hover the card tilts -1° and lifts 3px over 0.45s while the frame turns pink.

### Inputs / Fields
- **Label form (public):** each row is a printed caption (600) beside a borderless input on a 3px dotted rule; typed text appears in Patrick Hand cobalt at 1.55rem. The textarea is ruled with 38px lines.
- **Focus:** the row's rule turns solid pink. **Error:** solid crimson rule plus a 600-weight message beneath.
- **Admin fields:** white, 10px radius, inset 2px line ring turning pink on focus.

### Navigation
- **Header:** cobalt bar, 84px, brand mark plus wordmark at 800. Links are 600-weight pills; hover is 12% white; the current page is a white pill with a 2px pink inset ring; the register CTA is a pink pill at 800.
- **Mobile (≤900px):** an outlined "menu" toggle opens a full-width cobalt-deep sheet with stacked 14px-padded links and a full-width CTA.
- **Footer:** ink field, three columns collapsing to one at 800px, dotted divider before the note line.

### Quick-Contact Dock (signature)
The "one tap to a human" device. In the hero it is a status line (green dot when within the placeholder hours) above outline pills for Zalo, Messenger and a pink call pill. Once the hero leaves view the fixed dock fades in bottom-right: a white pill with a 2px cobalt inset ring, sky link pills turning yellow on hover and a pink call pill. On mobile it spans the width in one row with the hours and number hidden.

### Empty and Success States
Empty states show a dashed ruled-line drawing and a handwritten line in cobalt; form success shows a handwritten thank-you and the reference code on a yellow pill.

## Do's and Don'ts

### Do:
- **Do** build sections as full-bleed fields (cobalt, yellow, paper, cream) and put content on white labels with a 4px dashed frame.
- **Do** keep pink for pressable, selected and focused states only.
- **Do** write user-entered and "filled-in" values in Patrick Hand cobalt on a 3px dotted rule.
- **Do** define edges with inset 2px rings or dashed and dotted lines.
- **Do** keep tap targets at least 38px (admin) and 52px (public buttons), and keep body text at 17px or larger.
- **Do** mark placeholder data as placeholder (monogram note, sample hours) until real details arrive.

### Don't:
- **Don't** add drop shadows to labels, cards, the dock or buttons.
- **Don't** use the label tab as a section eyebrow or a kicker over a heading; it names the label it sits on.
- **Don't** use Patrick Hand for headings, navigation or paragraphs.
- **Don't** tilt every label; one or two per screen, grids stay straight.
- **Don't** state unverifiable claims (callback times, "most chosen", client counts) on labels, tabs or chips.
- **Don't** add font files beyond Be Vietnam Pro 400, 600, 800 and Patrick Hand 400.
