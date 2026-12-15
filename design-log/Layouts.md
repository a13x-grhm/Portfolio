# Layouts

Eight layout types make up every page. A new page is one of these, or two stacked. Each one sits inside the shell, and none of them changes it.

## 0. The shell (every page)

- The **header** is the hamburger + wordmark at top-left and three links pinned at top-right (FEATURED, ARCHIVE, ABOUT, CONTACT). The hamburger and the links stay put while you scroll; the wordmark scrolls away.
- Pages with no hero start with a **header spacer**: wordmark height × .78 + 64px of blank paper.
- The **footer** is centred: JOIN THE NEWSLETTER, then the socials row.
- The **menu** is a full-viewport overlay on paper (see README).
- The **newsletter popup** is an overlay (layout 8).

## 1. Campaign hero

ZARA's full-screen campaign image. Used on Home and the five industry pages.

- One full-bleed image, clamp(520px, 58vw, 760px) tall. On phone it's 9:16.
- The header floats over it, so keep the top-left area of the image light and calm.
- At most one text element on the image: a corner link (FEATURED WORK, VIEW WORK), bottom-right, 20px inset.
- **Home is a slideshow** of five graphics, one per featured project. The home hero fills the screen (100% of the viewport height) on white. Each graphic sits in one **3:4 frame**, aligned right, as large as fits between the header (96px) and the caption line (80px); the progress bar runs the frame's full width, 23px below it. The **mission statement** sits left in `display` caps on four fixed lines (I'M ALEX, A GRAPHIC / DESIGNER. STUDIO-LEVEL / CREATIVE WITH A / STRATEGY BEHIND IT.). If the wording changes, re-break it so the longest line is about 12.8em and set that number in the font-size rule, sized so its longest line runs about 14% of the frame's width over the frame's left edge. On phones and other tall screens the two stack: the statement wraps freely above, and its last line overlaps the top of the frame. The split section below keeps only the three supporting lines and See solutions. The background and the line under the graphic stay put; only the graphic crossfades (0.9s). The line is the progress bar: one segment per slide, a 1px hairline like every other line on the site; the current segment fills in ink over 5 seconds with an ease-in-out, over a track of ink at 30%. Clicking a segment jumps to that slide. Bottom-left: the project name and `1 / 5`; no Next or Pause buttons. It swipes on touch, pauses for keyboard focus and hidden tabs, and doesn't advance on its own for reduced motion. Each slide links to its case study.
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

An editorial grid. Used for Featured.

- **Grid**: 12 columns with 20px gutters and 20px outer margins on desktop; 6 columns on tablet (≤900px); one column on phone (≤640px). Every image and caption starts and ends on a column line. Nothing is sized or offset by eye.
- **Vertical rhythm**: one unit, `u` = 48px (40px tablet, 28px phone). Spreads are 2u apart. The only offset on the page is the pair's second image, which drops exactly 2u.
- **Ratios by role**: wide 3:2, pair 4:5, panorama 16:7. Images in the same role always share a ratio.
- **Caption block** (the same everywhere): two lines, both in ink: the project name, then SERVICE — YEAR. No numbers, no industry, no grey. Below an image it sits 10px under it, starting on the image's first column. Beside an image it's bottom-aligned to the image.
- **Spread 1**: image columns 1–8 at 3:2; caption columns 10–12, bottom-aligned.
- **Spread 2**: a pair at 4:5: columns 2–6, and columns 8–12 dropped 2u. Captions under each.
- **Spread 3**: panorama columns 1–12 at 16:7; caption under it, three columns wide.
- **Spread 4**: Spread 1 mirrored: caption columns 1–3, bottom-aligned; image columns 5–12 at 3:2.
- Then SEE EVERY PROJECT IN THE ARCHIVE, on column 1.
- **Tablet**: wide images and the panorama span all 6 columns with the caption under them (columns 1–3); the pair splits 3 + 3 columns with the 2u drop.
- **Phone**: one column, image then caption; the pair's drop becomes 1u.

## 5. Product grid

ZARA's category grid. Used for Archive, and any list of projects.

- No filter bar, no count, no view switcher: the Archive is the Wall. One pinned link, FILTERS, sits at the top right under the top links, with the ink / white tone rule.
- **FILTERS fans the options out** in a quarter circle down and to the left of the link: services on an inner arc, industries on an outer arc, each starting with ALL, in short labels (SEASONAL, BRANDING, WEB, PRINT, MARKETING · FOOD & DRINK, RETAIL, LOCAL, CREATIVES, NON-PROFIT). Labels fly out with a slight stagger and are spaced evenly down each arc. No arc lines, no white overlay: only a blur that comes from the top-right corner and fades out over about a quarter of the screen. Each label turns ink or white for what sits under it. Picking an option applies it at once and underlines it; the link then reads FILTERS · BRANDING, RETAIL. Press anywhere else, the link again, or Esc to close.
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

Words beside a picture. Used for About.

- Two columns, 1fr / 1.2fr, 28px gap, 20px margin.
- A narrow 3:4 portrait (about a third of the width, also beside the text on phone), then MY STORY in `title`, two short paragraphs in `body`, and START A PROJECT as an underlined link.
- Phone: one column.

## 7b. Contact (floating work)

- The page is at least one screen tall. The form block (up to 640px wide) sits in the middle: START A PROJECT in `title`, the ad lib, SEND INQUIRY, then OR EMAIL … in muted.
- The ad lib: "Hi, I'm ____ and my business is in ____ ▾. I'd like help with ____ ▾. My email is ____. Here's the idea:" then ruled lines for the message. Every blank is a 1px ink hairline to write on, with no placeholder text or caption; the sentence says what goes there. Answers are set in ink and the blank widens to fit. The message has one hairline per line of text and grows as you type. Sentence size 17–21px, line height 2.4. A missing blank turns its line red, and one error line under the message names every missing blank.
- Around it: about a dozen linked 3:4 cards of past work, scattered once per screen size and never over the form (40px clear on desktop, 30px on phone). Desktop puts them in the strips left and right of the form; below 900px they sit in bands above and below it. Card widths: 110–190px desktop, 96–132px tablet, 70–98px phone.
- Motion: each card drifts slowly (±7px, a slight lean), shifts away from the pointer by depth (up to 22px), lifts to 1.05× on hover, and nudges outward a little as you type. Nothing moves for reduced motion. On page change the cards fall with everything else.

## 8. Overlay (newsletter popup)

- `scrim` over the page. A paper card up to 540px wide, centred, padded 40px 36px 30px. On phone it's a full-width bottom sheet.
- Inside: a ✕ top-right; CAN I EMAIL YOU? in `title`; one `body` line; the sentence "I'M A [ROLE ⌄] AND MY EMAIL IS [EMAIL]." in `lead`, with hairline blanks (no placeholder text); the error line; the YES, EMAIL ME outline button.
- On success, the form is replaced by "Thank you. See you next month." in `lead`.
- Trigger: once per visitor after a short delay or partway down the page. Any JOIN THE NEWSLETTER link reopens it.
