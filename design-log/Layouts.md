# Layouts

Eight layout types make up every page. A new page is one of these, or two stacked. Each one sits inside the shell, and none of them changes it.

## 0. The shell (every page)

- The **header** floats over the top-left: hamburger + wordmark. Nothing else.
- Pages with no hero start with a **header spacer**: wordmark height × .78 + 64px of blank paper.
- The **footer** is centred: JOIN THE NEWSLETTER, then the socials row.
- The **menu** is a full-viewport overlay on paper (see README).
- The **newsletter popup** is an overlay (layout 8).

## 1. Campaign hero

ZARA's full-screen campaign image. Used on Home and the five industry pages.

- One full-bleed image, clamp(520px, 58vw, 760px) tall. On phone it's 9:16.
- The header floats over it, so keep the top-left area of the image light and calm.
- At most one text element on the image: a corner link (FEATURED WORK, VIEW WORK), bottom-right, 20px inset.
- **Industry pages** follow it with a two-column band. The left column is empty. The right column holds three short copy lines in `body`, then START A PROJECT, underlined. The statement (e.g. WELCOME PEOPLE BEFORE THEY WALK IN) is set in `display` in the left column, or over a light part of the image. It is never condensed.
- Phone: the band becomes one column.

## 2. Split panel

An image beside a block of words. Used for WHY YOU NEED A GRAPHIC DESIGNER on Home.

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

- Two filter rows: services, then industries. Each starts with ALL. They're text links, underlined when selected.
- One control row: the count on the left (15 PROJECTS), VIEW 2 4 6 on the right (VIEW 1 2 on phone).
- Tiles at `ratio-portrait` 3:4 with 2px gutters. Caption: project, then SERVICE — YEAR in muted. Captions are hidden at 6 across.
- Empty state: "No projects match." followed by an underlined CLEAR FILTERS link.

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
- Block one: a 3:4 portrait, then MY STORY in `title` and three short paragraphs in `body`.
- A hairline, then block two: CONTACT in `title` and a list of label (muted) and value pairs, then the inquiry form.
- Form order: NAME, EMAIL, INDUSTRY (dropdown), the service choice list, MESSAGE, then SEND INQUIRY.
- Phone: one column.

## 8. Overlay (newsletter popup)

- `scrim` over the page. A paper card up to 540px wide, centred, padded 40px 36px 30px. On phone it's a full-width bottom sheet.
- Inside: a ✕ top-right; CAN I EMAIL YOU? in `title`; one `body` line; the sentence "I'M A [ROLE ⌄] AND MY EMAIL IS [EMAIL]." in `lead`, with inline fields and no lines; the error line; the YES, EMAIL ME outline button.
- On success, the form is replaced by "Thank you. See you next month." in `lead`.
- Trigger: once per visitor after a short delay or partway down the page. Any JOIN THE NEWSLETTER link reopens it.
