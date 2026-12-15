# ALEX GRAHAM (CRTV)

The design log for the portfolio website: every rule a page follows, so a new page looks like it was always there. The site borrows ZARA's visual language — big images, tiny all-caps type, almost no chrome — rebuilt in Arial, with one condensed wordmark as the only flourish.

Read this page first, then **Layouts** (the eight page types) and **Sitemap** (what each page is and which layout it uses). Exact values live in the tokens; each piece of UI is shown live under Components.

## The nine rules that never bend

1. **Images first, words second.** A page is mostly full-bleed imagery with 2px gutters (`gutter`). Copy is a few short lines in 11px capitals.
2. **Only the name is condensed.** Arial Medium at 50% width belongs to ALEX GRAHAM and nothing else. Every heading, statement and title is regular-width Arial.
3. **No eyebrow labels.** No small grey words above headings or lists ("BY CLIENT", "INCLUDES", "SECTION 01"). Group with space, not labels. ZARA's own control words are fine: VIEW, + DETAILS, YOU MAY ALSO LIKE, VIEW ALL IN ARCHIVE.
4. **Never white text on black.** Text is `ink` on `paper` or on a light image. Buttons are outlined, selected states are underlined, dark images carry no text.
5. **No boxes on fields.** A field is a grey placeholder word on white. Long forms add one faint underline; inline fields get none. A dropdown is its word plus a small chevron, and its open list is white with black text.
6. **Square everything.** No rounded corners, shadows, gradients, blur or glow. `radius-none` everywhere.
7. **Navigation lives in the menu, with three shortcuts.** The header is the hamburger and the wordmark at top-left and three pinned links at top-right: FEATURED, ARCHIVE, ABOUT, CONTACT (Contact always last, at the far right). Nothing else goes in it. The footer is the newsletter link and the socials, nothing else.
8. **Links are words.** Underline on hover and for the current or selected item. The only icons are the hamburger, its close ✕, the dropdown chevron and + / ✓ on choices.
9. **Every line is a 1px hairline.** The hamburger, the X, the hero progress bar, section rules, field underlines and button outlines are all 1px, in ink or at a lower opacity. Nothing is drawn thicker. The hamburger and progress bar snap to whole screen pixels so both lines look identical on scaled displays (125%, 150%).

## Typography

One family: **Arial** (`Arial, Helvetica, sans-serif`), all caps via `text-transform: uppercase`. Write source copy in sentence case; the CSS capitalises it.

| Style | Size | Leading | Tracking | Weight | Used for |
| --- | --- | --- | --- | --- | --- |
| `wordmark` | clamp(27px, 4.2vw, 50px), drawn at 50% width | .78 | −0.045em | Medium 500 | The name. Nothing else. |
| `display` | clamp(26px, 4.2vw, 46px) | 1 | −0.01em | 400 | One statement per section, max 12ch wide |
| `title` | clamp(24px, 3.4vw, 34px) | 1 | −0.01em | 400 | Popup headline; MY STORY, CONTACT |
| `lead` | 16px | 1.6 | 0.02em | 400 | Field values, dropdowns, the popup sentence, confirmations |
| `product` | 13px | 1.5 | 0.03em | 400 | Service name atop a case-study panel |
| `body` | 11px | 1.7 | 0.03em | 400 | Everything else: copy, captions, links, filters, buttons |
| `nav` | 11px | 2.1 | 0.03em | 400 | Menu lists |
| `error` | 12px | 1.4 | 0 | 400 | Form errors — the only sentence-case text |

- **Four sizes per page at most**: the wordmark, one of display or title, lead if there's a form, and body.
- **Hierarchy comes from size and space, never weight.** Everything except the wordmark is 400. No bold, no italics.
- **Phone uses the same sizes as tablet.** Make tap targets bigger with padding, not bigger type.
- Buttons track wider at 0.06em. Muted lines use `ink-muted`, never a lighter grey.

## The wordmark

ALEX GRAHAM, in one span, with no superscript:

- Arial Medium 500 (falls back to Arial with a 0.01em text-stroke), tracking −0.045em, leading .78, `transform: scaleX(.5) scaleY(var(--sy))` from the top-left corner.
- Size clamp(27px, 4.2vw, 50px): half of the original.
- A transform doesn't change layout, so a wrapper's width is set to half the span's measured width by script, measured again after fonts load and on resize.
- Position: pinned to the top of the viewport (fixed), 18px down, after the hamburger (20px margin + `hamburger` width + 18px gap). It always links home.
- **It reacts to scroll speed, in height only.** Scrolling down squashes it (to 78% at the fastest); scrolling up stretches it (to 190% at the fastest). It eases back to 100% when scrolling stops. Width never changes. Off for reduced motion.
- Like the hamburger, it turns ink on light grounds and white on dark ones.
- Never recolour, outline or stack it, and never use the condensed treatment for any other text.

## The blur orb

A 200px circle of gaussian blur (12px, soft-edged) trails the cursor with a little lag on mouse and trackpad devices. It blurs whatever is under it and shrinks to 56px over links, buttons and fields so they stay readable. No colour, no outline. Hidden on touch screens; follows without lag for reduced motion.

## Images and motion

- **Every image is a link.** Project images open their case study; the home intro image opens About; an industry hero opens the Archive filtered to that industry; the About portrait opens Contact; Contact's floating cards open their case studies. Case-study images open full screen over a blur (Esc, the backdrop or Close shuts it; arrows step through).
- **Motion is eased, never snappy:** cubic-bezier(.2,.8,.2,1), 0.4–0.6s. Images don't blur or change on hover, except Archive cards (below). The menu and the newsletter popup arrive from an 8px blur. Everything is instant for reduced motion.
- **Page transition: the page falls.** On any link, the pieces on screen (images, tiles, headings, lines of copy, buttons, the footer) drop off the bottom of the screen, each with a small random tilt (up to 9°) and a staggered start, accelerating like gravity (cubic-bezier(.55,0,1,.45), about 0.55s). The next page's pieces settle in from 28px above, top-left first. The header never moves: the hamburger, the wordmark, the top links and the FILTERS link stay put.
- **The menu button must always work:** it sits above everything else on the page (the header layer is z-index 8) and has a 12px larger invisible hit area all round.

## Colour

The interface is black and white. Colour comes from the work.

| Token | Value | Use |
| --- | --- | --- |
| `paper` | #ffffff | Every UI ground: pages, menu, popup, fields, the open dropdown list |
| `ink` | #111111 | All text, lines, outlines, the chevron |
| `ink-muted` | #767676 | Second caption lines, menu descriptions, labels, counts (4.54:1) |
| `placeholder` | = ink-muted | Empty field and dropdown words; turns `ink` when filled |
| `hairline` | #eeeeee | Section dividers, expand-row separators |
| `field-line` | #cccccc | One underline under contact-form fields |
| `hover` | #f3f1ec | Outline-button hover fill |
| `error` | #b3261e | Form errors only |
| `scrim` | rgba(17,17,17,.25) | Behind the popup |
| `panel` | = art-bone | Ground of a split text panel |

The `art-*` tokens (olive, bone, clay, ink, sky, butter, sand, paper) are the **placeholder art palette**: flat stand-ins for your photography in the prototype. Real images replace them. Keep `panel` (bone) as the one coloured UI ground.

- No colour for state. Selected, current and active are shown with an underline.
- Captions go under images, never on top. A link on a hero sits in a corner over a light area only.
- Force `color-scheme: light` on the whole site so form controls and dropdown lists never render dark.

## Spacing and grid

| Token | Value | Use |
| --- | --- | --- |
| `gutter` | 2px | Between image tiles and stacked images |
| `space-xs` | 6px | Between wrapped link rows; tap padding on phone |
| `space-sm` | 12px | Between form rows; above a closing link |
| `space-link` | 16px | Between inline links |
| `margin` | 20px | Page side margin for text, header inset, corner links |
| `hang` | 22px | Menu hanging indent |
| `space-md` | 28px | Column gap in info layouts; popup padding |
| `space-lg` | 44px | Between sections; footer bottom |
| `space-xl` | 48px | Footer top; above the menu socials |
| `hamburger` | clamp(40px, 4.2vw, 56px) | Hamburger width (1px hairlines, 10px apart) |
| `menu-inset` | 20px + `hamburger` + 18px | Menu left edge, aligned to the wordmark (20px on phone) |

- **Images are full-bleed.** They ignore the margin and touch the page edges. Text and captions sit inside the 20px margin.
- **No max width** on the page. Text blocks cap themselves: copy columns at about 60 characters, statements at 12ch.
- Pages without a hero start with a header spacer: wordmark height × .78 + 64px.

## Imagery

- Full-bleed, square-cornered, no borders, no overlays, no gradients. Separate tiles with the 2px `gutter`.
- Ratios: `ratio-portrait` 3:4 (archive, services), `ratio-feature` 4:5 (galleries, pairs), `ratio-industry` 2:3, `ratio-wide` 16:7, `ratio-banner` 16:8, hero clamp(520px, 58vw, 760px) tall on desktop and 9:16 on phone.
- **Captions**: under the image, 7px above, 8px in from the left. Line 1 is the name in ink. Line 2 is muted meta, written `SERVICE — YEAR` or the industry. In a case-study listing, put the service on the left and the project on the right.
- At the densest archive view (6 across), captions are hidden.
- One link may sit on a hero image, in the bottom-right corner, 20px inset.

## Header, menu and footer

These are identical on every page. Never add links to them.

- **Header**: the hamburger plus the wordmark at top-left, and three top links at top-right, over the top of the page.
  - The **hamburger is pinned**: fixed 12px from the top and 20px from the left on every page, 40–56px wide with two 1px hairlines 10px apart. It turns ink on light grounds, white on dark grounds, and blends (difference) over photos. No box behind it.
  - The **top links are pinned too**: FEATURED, ARCHIVE, ABOUT, CONTACT, fixed 12px from the top and 20px from the right, 22px apart, in body caps (11px). The current page's link is underlined. Same ink / white / blend rule as the hamburger. On phone they stack right-aligned at 10px, one link per line, so they clear the wordmark.
  - The **wordmark is pinned too**, and its height reacts to scroll speed (see The wordmark).
  - Anything sticky (like the case-study panel) sits at least 72px from the top so it clears the pinned controls, and in-page links scroll with a 72px offset.
- **Menu**: fills the viewport on `paper` (`z-menu`). The hamburger turns into a ✕ in the same spot. Content starts below the wordmark, lined up with it (`menu-inset`).
  - SOLUTIONS, then the five industries and the five services as two indented lists (22px), separated by space and no labels.
  - FEATURED, ARCHIVE and ABOUT / CONTACT, each with a one-line description hanging 22px beneath it.
  - A muted row of socials and JOIN THE NEWSLETTER at the bottom.
  - Desktop: two columns: the main links on the left (1fr) and Solutions on the right (2fr), with its lists side by side. Tablet: the lists stack. Phone: one column, 20px inset, same 11px type with extra tap padding.
- **Footer**: centred. JOIN THE NEWSLETTER, then INSTAGRAM, COSMOS, LINKEDIN, PINTEREST. 48px above, 44px below. No ©, no page links.

## Forms

- **Text field**: forms are written as sentences (the newsletter and the contact form). Each blank is a 1px ink hairline inline in the sentence, with no box, no placeholder text and no caption; the words around it say what goes there. Answers are in ink caps and the blank widens to fit. Errors turn the blank's line red.
- **Dropdown**: the current word plus a 6px chevron (1px ink, rotated 45°). Its width fits the chosen option. Grey until chosen, then ink. The open list is white with black text.
- **Choice list**: "+ ITEM" toggles to "✓ ITEM", underlined.
- **Button**: full width, 1px ink outline, 15px padding, tracking 0.06em, `hover` fill on hover. One per form. The label is a short verb phrase: SEND INQUIRY, YES, EMAIL ME, ADD TO INQUIRY.
- **Errors**: under the field, in the `error` style, cleared as soon as the person edits the field. Validate on submit.
- **Success**: replaces the form with one `lead` line.

## Copy

- Voice: first person, plain, confident, a little dry. One idea per line, about 60 characters.
- No exclamation marks, buzzwords or emoji. Never invent numbers, results, client quotes or testimonials.
- An industry page has one statement, three short lines and one link.
- Case-study sales copy is two sentences at most. The timeline sits where ZARA puts the price.
- Menu descriptions: one line, a phrase plus a full stop.
- Project names, timelines and contact details in the prototype are samples to replace.

## Responsive

Breakpoints go by page width: phone ≤ 640px (`bp-phone`), tablet 641–900px (`bp-tablet`), desktop above 900px.

- Two-column layouts → one column on phone, image first, caption or text after.
- Five industry tiles: 5 across on tablet and desktop. On phone, 2 across with the fifth spanning both columns at 4:3.
- Archive views: 2 / 4 / 6 on tablet and desktop, 1 / 2 on phone (default 2).
- The staggered lookbook offset is dropped on phone.
- Hero: clamp(520px, 58vw, 760px) tall, or 9:16 on phone.
- The popup is centred on tablet and desktop, and a bottom sheet on phone.
- Check every page at 390px, 768px and at least 1100px.

## Accessibility

- Contrast: ink 18.9:1, ink-muted 4.54:1, error about 6:1 on paper. `field-line` is decorative, because the placeholder word names the field.
- Fields are 16px so iOS doesn't zoom. Each field has an aria-label naming it.
- The menu button has `aria-label="Menu"` and toggles. Esc closes the menu and the popup.
- Focus shows as a 1px dotted ink outline, offset 4px.
- The popup is `role="dialog"`, labelled by its headline. It closes with ✕, Esc or a click outside, and shows once per visitor (stored in the browser).
- Under `prefers-reduced-motion`, turn off the menu slide and the icon morph.

## Building a new page — checklist

1. Pick a layout from **Layouts**. If none fits, combine two. Don't invent a new pattern.
2. Keep the shell untouched (header, menu, footer). Add the page to the menu: as a main page with a one-line description, or under Solutions.
3. Lead with an image. Put text in the margin, captions under images, statements in `display`.
4. Use four type sizes at most, all caps, weight 400.
5. Check it against the nine rules: no eyebrows, no white on black, no boxes, no radius, nothing condensed but the name, every line 1px.
6. Check it at 390px, 768px and 1100px+, and confirm every caption still sits under its image.
7. Read the copy aloud. It should be short, first person, with no invented claims.
