# Layouts

Eight layout types make up every page. A new page is one of these, or two stacked. Each one sits inside the shell, and none of them changes it.

## 0. The shell (every page)

- The **header** is the hamburger + wordmark at top-left and three links pinned at top-right (FEATURED, ARCHIVE, CONTACT / ABOUT). The hamburger and the links stay put while you scroll; the wordmark scrolls away.
- Pages with no hero start with a **header spacer**: wordmark height × .78 + 64px of blank paper.
- The **footer** is centred: JOIN THE NEWSLETTER, then the socials row.
- The **menu** is a full-viewport overlay on paper (see README).
- The **newsletter popup** is an overlay (layout 8).

## 1. Campaign hero

ZARA's full-screen campaign image. Used on Home and the five industry pages.

- One full-bleed image, clamp(520px, 58vw, 760px) tall. On phone it's 9:16.
- The header floats over it, so keep the top-left area of the image light and calm.
- At most one text element on the image: a corner link (FEATURED WORK, VIEW WORK), bottom-right, 20px inset.
- **Home is a slideshow** of five graphics, one per featured project. The background and the line under the graphic stay put; only the graphic crossfades (0.9s). The line is the progress bar: one segment per slide, a 1px hairline like every other line on the site; the current segment fills in ink over 5 seconds with an ease-in-out, over a track of ink at 30%. Clicking a segment jumps to that slide. Bottom-left: the project name and `1 / 5`; no Next or Pause buttons. It swipes on touch, pauses for keyboard focus and hidden tabs, and doesn't advance on its own for reduced motion. Each slide links to its case study.
- **Industry pages** follow it with a two-column band. The left column is empty. The right column holds three short copy lines in `body`, then START A PROJECT, underlined. The statement (e.g. WELCOME PEOPLE BEFORE THEY WALK IN) is set in `display` in the left column, or over a light part of the image. It is never condensed.
- Phone: the band becomes one column.

## 2. Split panel

An image beside a block of words. Used for the intro on Home: I’M ALEX — A GRAPHIC DESIGNER MAKING STUDIO-LEVEL CREATIVE ACCESSIBLE TO BUSINESSES. (The display line may run to 18ch here.)

- Two equal columns, no gap. Left: an image at `ratio-feature` 4:5. Right: a `panel` (bone) ground with padding clamp(20px, 4vw, 48px).
- Inside the panel: the `display` statement at the top, max 12ch. At the bottom: three short `body` lines, then one underlined link.
- Phone: the image stacks above the panel.

## 3. Tile row and pair grid

ZARA's category entry points. Used for the Solutions landing, and for the two-tile row (Featured / Archive) on Home.

- **Tile row**: equal tiles with 2px gutters and a caption under each. The industry row is 5 × `ratio-industry` 2:3. On phone it's 2 across, with the last tile spanning both at 4:3.
- **Banner**: one full-width `ratio-banner` 16:8 image with a two-sided caption: the service on the left, the project on the right in muted. 20px margin.
- **Pair grid**: 2 × `ratio-feature` 4:5 with two-sided captions. One column on phone.
- A home tile can carry its label on the image (bottom-left, 14px inset), but only on a light image.

## 4. Lookbook

ZARA's editorial spreads. Used for Featured.

- Row A: image 2fr with the caption column 1fr beside it, caption anchored to the bottom.
- Row B: two images side by side at 4:5. The second is pushed down 12vw to stagger.
- Row C: one image at `ratio-wide` 16:7, caption below.
- Row D: Row A mirrored (caption 1fr, image 2fr at 3:2).
- 16px column gap, 40px between rows, 20px side margin. Here the images sit inside the margin.
- Captions have three lines: project, industry (muted), SERVICE — YEAR (muted).
- Phone: everything stacks, image first. The stagger is dropped.

## 5. Product grid

ZARA's category grid. Used for Archive, and any list of projects.

- No filter bar, no count, no view switcher: the Archive is the Wall. One pinned link, FILTERS, sits at the top right under the top links, with the ink / white tone rule.
- **FILTERS fans the options out** in a quarter circle down and to the left of the link: services on an inner arc, industries on an outer arc, each starting with ALL, in short labels (SEASONAL, BRANDING, WEB, PRINT, MARKETING · FOOD & DRINK, RETAIL, LOCAL, CREATIVES, CHURCH). Labels fly out with a slight stagger and are spaced evenly down each arc. No arc lines, no white overlay: only a blur that comes from the top-right corner and fades out over about a quarter of the screen. Each label turns ink or white for what sits under it. Picking an option applies it at once and underlines it; the link then reads FILTERS · BRANDING, RETAIL. Press anywhere else, the link again, or Esc to close.
- **The Archive opens as the Wall.** Every project laid out in a block (columns offset by half a tile) that repeats endlessly in every direction and runs edge to edge behind the header and the FILTERS link. Drag it with a mouse or finger, scroll it with a wheel or trackpad, or use the arrow keys. It glides a little after you let go (not for reduced motion).
  - Hover grows the card to 106% (0.6s, eased) and shows the PROJECT on the left and the YEAR on the right underneath, exactly as wide as the grown card. The letters slide up into place one after another (14ms apart, 0.5s each). Never on a box.
  - A click opens the case study. On touch, the first tap shows the name and a second tap opens it.
  - Filters dim everything that doesn't match to 10%. With no matches, "No projects match. CLEAR FILTERS" sits in the centre of the screen.
  - Tiles are 220px wide on desktop and 150px on phone, at 4:5, with 28px (18px) gaps across and 48px (40px) down, so the hover line fits underneath.
  - The footer is hidden on the Wall; its links are all in the menu.

## 6. Product detail (case study)

ZARA's product page. Used for the five service case studies.

- A row of the five services across the top, as text links. The current one is underlined.
- Two columns, 1.35fr / 1fr, 24px gap. The left column has no right margin.
  - Left: a stack of 4:5 images with 2px gutters.
  - Right (sticky, top 12px): the service name in `product`; PROJECT · INDUSTRY in muted; the timeline (where the price goes); two sentences of sales copy; the deliverables as a size-style list (rows with a hairline under each, ✓ when picked); ADD TO INQUIRY as an outline button; expand rows for BRIEF, PROCESS and DELIVERED (+ / −).
- Then one `ratio-wide` image, YOU MAY ALSO LIKE, and four 3:4 tiles of the other services.
- Phone: one column, images first, and the panel is no longer sticky.

## 7. Info split

Words beside a picture. Used for About / Contact.

- Two columns, 1fr / 1.2fr, 28px gap, 20px margin.
- Block one, kept short so the contact form peeks out on the first screen: a narrow 3:4 portrait (about a third of the width, also beside the text on phone), then MY STORY in `title` and two short paragraphs in `body`.
- A hairline, then block two: CONTACT in `title` with the label (muted) and value pairs on the left, the inquiry form on the right.
- The inquiry form is an ad lib sentence, the same pattern as the newsletter: "Hi, I'm NAME and my business is in INDUSTRY ▾. I'd like help with SERVICE ▾. You can reach me at EMAIL. Here's the idea:" then a borderless message field that grows as you type, then SEND INQUIRY. Blanks are grey caps placeholders with no box or line, and widen to fit what's typed. Sentence size is 16–20px. One error line under the message names every missing blank.
- Phone: one column.

## 8. Overlay (newsletter popup)

- `scrim` over the page. A paper card up to 540px wide, centred, padded 40px 36px 30px. On phone it's a full-width bottom sheet.
- Inside: a ✕ top-right; CAN I EMAIL YOU? in `title`; one `body` line; the sentence "I'M A [ROLE ⌄] AND MY EMAIL IS [EMAIL]." in `lead`, with inline fields and no lines; the error line; the YES, EMAIL ME outline button.
- On success, the form is replaced by "Thank you. See you next month." in `lead`.
- Trigger: once per visitor after a short delay or partway down the page. Any JOIN THE NEWSLETTER link reopens it.
