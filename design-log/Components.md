# Components

Every reusable piece of the site, with its rules. Values come from `tokens.json`; layouts from `Layouts.md`.

## Wordmark

ALEX GRAHAM in Arial Medium at 50% width: the site's only condensed text and its only flourish. No superscript.

- **Markup**: `<a href="/" id="wm"><span class="wb"><span class="ws">Alex Graham</span></span></a>`. Capitals come from CSS.
- **Type**: the `wordmark` style. font-size clamp(27px, 4.2vw, 50px), weight 500, leading .78, tracking −0.045em, `transform: scaleX(.5) scaleY(var(--sy,1))` with `transform-origin: 0 0`, and a `-webkit-text-stroke: .01em currentColor` that firms it up when Arial Medium isn't installed.
- **Width fix**: transforms don't change layout, so set the outer `.wb` width to `ws.offsetWidth × .5` in script. Run it on load, after `document.fonts.ready` and on resize.
- **Placement**: pinned (fixed) at the top-left, 18px from the top, starting after the hamburger (20px + `hamburger` + 18px from the left edge). It links home.
- **Scroll stretch**: script tracks scroll speed and sets `--sy`. Down squashes to 78% at most, up stretches to 190% at most, and it eases back to 1 when scrolling stops. Height only, never width. Off for reduced motion.
- **Tone**: ink on light grounds, white on dark, like the hamburger.
- **Don't**: recolour it, outline it, stack it on two lines, or use the condensed treatment for any other words.

## Header

The hamburger and the wordmark at the top-left of every page, and three top links at the top-right. Nothing else goes in it.

- **Position**: the wordmark sits at the top of the page (absolute, 16px down) over the hero image or the header spacer; the hamburger and top links are fixed above it (`z-index` 4).
- **Hamburger**: two 1px hairlines, `hamburger` wide (40px on phone up to 56px on desktop) and 10px apart, in a 40px-tall hit area, with an 18px gap before the wordmark. `aria-label="Menu"`. When the menu is open, the lines rotate ±45° into a ✕ in the same spot.
- **Pinned**: the hamburger is `position: fixed` 12px from the top and 20px from the left, so it stays put while you scroll; the wordmark scrolls away with the page.
- **Tone**: the hamburger reads the colour underneath it and turns ink on light grounds, white on dark grounds, and white with `mix-blend-mode: difference` over photos and video. Never put a box or circle behind it.
- **Wordmark**: see Wordmark. It always links home.
- **Over images**: the wordmark stays ink, so choose or crop hero images with a light, calm top-left. The pinned controls follow the tone rule.
- **Never**: more links than the three top links, search, a cart or inquiry counter, or icons. Everything else lives in the Menu.
- **Spacer**: pages without a hero start with blank paper, wordmark height × .78 + 64px tall, so content clears the header.
- **Top links**: FEATURED, ARCHIVE, ABOUT, CONTACT (Contact at the far right), pinned at the top-right (fixed, 12px down, 20px in, 22px apart) in 11px body caps. The current page's link is underlined. Same tone rule as the hamburger. On phone: stacked and right-aligned at 10px, one link per line. They repeat links from the menu on purpose, as shortcuts.

## Menu

A full-viewport menu on paper that holds all of the site's navigation, set in hanging indents.

- **Opens** from the hamburger and fills the whole viewport (`z-menu` 6, under the header). Closes from the ✕, with Esc, or when you pick a link.
- **Starts** below the wordmark: top padding = wordmark height × .78 + 70px. Left edge at `menu-inset` (20px + `hamburger` + 18px), lined up with the wordmark. On phone, 20px.
- **Left column (1fr)**: FEATURED, ARCHIVE, ABOUT, CONTACT. Under each, a one-line description in `ink-muted`, hanging 22px in, max 32ch.
- **Right column (2fr)**: SOLUTIONS, then two lists indented by `hang` (22px). The five industries come first, then the five services. On desktop the lists sit side by side (56px apart). On tablet and phone they stack, with 14px between them. No labels on either list.
- **Bottom row**: INSTAGRAM, COSMOS, LINKEDIN, PINTEREST and JOIN THE NEWSLETTER in `ink-muted`, 48px below the lists.
- **Type**: the `nav` style (11px, leading 2.1) on every screen size. On phone, add 4px of vertical padding per link for tapping. Don't enlarge the type.
- **Adding a page**: a main page goes in the left column with a description. A new industry or service goes in its Solutions list.

- **Layering**: the menu covers the page (z-index 6), above everything on it, including the home statement and Archive's Filters link; only the hamburger, wordmark and top links sit above it. On phone, the main links come first, then Solutions.

## Footer

The end of every page: JOIN THE NEWSLETTER, then the socials row, centred. Nothing else.

- Padding `space-xl` (48px) above and `space-lg` (44px) below. 18px between the two rows.
- Socials, in order: INSTAGRAM, COSMOS, LINKEDIN, PINTEREST. Gap 18px; rows wrap with a 6px gap.
- JOIN THE NEWSLETTER opens the Newsletter popup.
- No © line, page links, logo or address. Contact details live on About / Contact.
- On phone, add 4px of vertical padding to each link for tapping.

## ImageTile

A square-cornered image with a small caption underneath. The building block of every grid.

- **Image**: fills its column edge to edge, square corners, no border, overlay or hover zoom. Ratio from the `ratio-*` tokens (3:4 archive, 4:5 feature, 2:3 industry, 16:7 wide, 16:8 banner).
- **Grid**: tiles touch, with the 2px `gutter` between them.
- **Caption (stacked)**: 7px below the image, 8px in from the left, `body` style at leading 1.45. Line 1 is the project in ink. Line 2 is muted meta: `SERVICE — YEAR`, or the industry.
- **Caption (two-sided)**: for case-study listings. The service on the left in ink, the project on the right in muted.
- **On-image label**: only for the two Home tiles, and only on a light image: bottom-left, 14px inset.
- **Dense view**: hide captions when the archive shows 6 across.
- **You provide**: the image (or a placeholder `art-*` ground), the alt text and the link.

## SplitPanel

An image beside a bone panel of words: one statement at the top, three short lines and a link at the bottom.

- **Columns**: two equal columns with no gap. On phone the image stacks above the panel.
- **Image**: `ratio-feature` 4:5, full-bleed, no text on it.
- **Panel**: the `panel` ground (bone), padding clamp(20px, 4vw, 48px). The content is pushed to the top and bottom, with at least 28px between.
- **Statement**: the `display` style, regular width, max 12ch. It is never condensed and never has a label above it.
- **Lines**: three `body` lines, one idea each, then one underlined link 12px below (SEE SOLUTIONS).
- Use at most one per page.

## Button

A full-width outline button in ink on paper: the site's only button, and never white text on black.

- **Style**: 1px `ink` border, `paper` fill, `radius-none`, 15px padding, `body` type with tracking 0.06em, all caps.
- **Hover**: the fill becomes `hover` (#f3f1ec). The text stays ink.
- **Focus**: a 1px dotted ink outline, offset 4px.
- **Labels**: a short verb phrase: SEND INQUIRY, YES, EMAIL ME, ADD TO INQUIRY. When it's an add-to-inquiry button, the label switches to ADDED TO INQUIRY once pressed.
- **One per form or panel.** Every other action is a text link.
- **Never**: a filled black button, icons, rounded corners, shadows or a second colour.

## TextField

A blank in a sentence: a 1px ink hairline to write on, inline with the words around it. No box, no placeholder text, no caption. The sentence says what goes there.

- **Type**: the sentence's own size (16px in the newsletter, 17–21px on Contact, never under 16px so phones don't zoom), all caps, tracking 0.02em. Answers are set in ink.
- **Line**: one 1px `ink` hairline under the blank, snapped to device pixels. 6px of space either side of the blank.
- **Width**: at least 7.5em, then it widens to fit what's typed.
- **Dropdown blank**: the same hairline, with the 6px down-arrow at the right end. Starts empty.
- **Message**: ruled hairlines, one per line of text (line height 2.2), starting at two lines and growing as you type.
- **Ground**: `paper`. Reset browser and host styles fully: `appearance: none`, no border except the hairline, no radius, shadow or background image. `color-scheme: light`; force autofill to stay white.
- **Focus**: the hairline doubles to 2px.
- **Error**: the blank's hairline turns `error` red, and one line under the form in the `error` style, sentence case, names every missing blank ("Fill in a valid email and a little about the project."). Clear it on input.
- **Accessibility**: every blank has an aria-label naming it (Your name, Your email).

## Dropdown

A native select shown as its current word plus a small chevron: no box, and a white list when it opens.

- **Closed**: the `lead` style, all caps. Grey `placeholder` word until a choice is made (ROLE, INDUSTRY), then ink.
- **Chevron**: a 6 × 6px square with 1px ink right and bottom borders, rotated 45°, 3px from the right inside 18px of right padding. `pointer-events: none`.
- **Width**: sized by script to the current option's text plus 22px, so the chevron always sits right after the word. Measure it again on change and after fonts load.
- **Open list**: the browser's native list, forced light with `color-scheme: light` and `option { background: #fff; color: #111 }`. It's never dark.
- **Reset**: `appearance: none`, no border, radius, shadow or background image.
- **Inline use**: inside a sentence ("I'M A ROLE ⌄ AND…"), with 6px either side.
- Keep it native, for keyboard, screen-reader and phone pickers.

## ChoiceList

Multi-select options as plain words: "+ ITEM" to pick, "✓ ITEM" underlined once picked. No chips, no boxes, no fills.

- **Type**: the `body` style, ink, with 6px vertical padding for tapping. 18px between items, 2px between wrapped rows.
- **States**: unpicked shows a "+ " prefix. Picked shows a "✓ " prefix and an underline. Colour never changes.
- **Accessibility**: each item is `role="button"` with `aria-pressed`, and toggles with Enter or Space. Focus is a 1px dotted outline.
- **Used for**: the services on the contact form. ADD TO INQUIRY on a case study pre-picks its service here.

## FilterBar

ZARA-style text filters over a product grid: a row for services, a row for industries, then the count and the view toggle.

- **Rows**: text links in the `body` style, 16px apart (`space-link`), wrapping with a 4px gap. Each row starts with ALL. The selected item is underlined.
- **Order**: services first, then industries. No labels in front of the rows.
- **Count**: "N PROJECTS" on the left, in ink.
- **View toggle**: VIEW (muted), then 2 4 6 on tablet and desktop, or 1 2 on phone. The current one is underlined. At 6, the grid hides captions.
- **Empty result**: "No projects match." followed by an underlined CLEAR FILTERS link.
- Industry pages link here with their industry already selected.

## ExpandRow

A row that opens to show detail, like ZARA's composition and shipping rows: label on the left, + or − on the right, a hairline under it.

- **Row**: the `body` style, 9px vertical padding, a `hairline` rule beneath. The whole row is a button with `aria-expanded`.
- **Open**: the detail appears 8px below, in ink, leading 1.6. The + becomes −.
- **Case studies use three**: BRIEF (what the client needed), PROCESS, and DELIVERED (the deliverables joined with ·). Add a RESULT row only when you have real results.
- One row open at a time.

## DetailPanel

The case-study page, laid out like a ZARA product page: a stack of images on the left and a sticky panel on the right. The timeline sits where the price would be.

- **Columns**: 1.35fr / 1fr, 24px gap, 20px right margin. The image column runs to the left edge. On phone everything stacks, images first, and the panel stops being sticky.
- **Images**: 4:5 tiles, 2px apart.
- **Panel order** (14px apart, sticky at top 12px):
  1. The service name in the `product` style (13px).
  2. PROJECT · INDUSTRY in `ink-muted`.
  3. The timeline (2–3 WEEKS, ONGOING).
  4. Sales copy: two sentences at most.
  5. Deliverables as a size-style list: a 1px ink rule on top, a `hairline` under each row, ✓ on the right when picked.
  6. ADD TO INQUIRY (Button), which also ticks the service on the contact form.
  7. ExpandRows: BRIEF, PROCESS, DELIVERED.
- **After the columns**: one `ratio-wide` image, then YOU MAY ALSO LIKE and four 3:4 tiles of the other services.
- **Top of page**: the five services as a text row. The current one is underlined.

## NewsletterPopup

"Can I email you?" as a white card over a light scrim. The signup is a sentence with blanks: I'M A ____ ⌄ AND MY EMAIL IS ____.

- **Overlay**: `scrim` over the whole page (`z-popup` 5). A `paper` card up to 540px wide, centred, with square corners and no shadow. Padding 40px 36px 30px, 18px gaps. On phone: a full-width bottom sheet with 34px 20px 24px padding.
- **Content**: a ✕ top-right; CAN I EMAIL YOU? in the `title` style; "What's happening in creative for your niche, once a month." in `body`; the sentence in `lead`, with an inline Dropdown and an inline TextField, each a hairline blank with no placeholder text (see TextField); the error line; YES, EMAIL ME as an outline Button.
- **ROLE options**: Hospitality / F&B owner, Retailer, Local business owner, Creative, Non-profit leader. Keep them in step with the industries.
- **Validation**: on submit, ask for both; a missing blank's hairline turns red. Errors read like "Pick your role and enter a valid email."
- **Success**: the form is replaced with "Thank you. See you next month." in `lead`.
- **Behaviour**: `role="dialog"`, labelled by the headline. Closes with ✕, Esc or a click on the scrim. Opens by itself only on Solutions pages, after 5 seconds there with the tab in view, once per visitor. JOIN THE NEWSLETTER opens it anywhere.
- **Connect**: the form posts to your email service (Mailchimp, Kit, Squarespace Email). Send the role as a tag so the monthly email can be split by niche.

