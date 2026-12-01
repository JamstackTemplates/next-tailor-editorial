# Website plan

This repository already contains the GitHub template files. To build this website, tell the coding
agent **`Implement plan/PLAN.md`**. The agent should read the
[build instructions](PROMPT_TEMPLATE.md) in this folder and the root [AGENTS.md](../AGENTS.md), then
implement the brief below.

Replace the bracketed prompts before handing this plan to the agent. Remove optional entries that
do not apply. Record business-specific requirements here so the shared prompt can be reused as-is.

## Business and audience

- Business and website purpose — Hem & Hush Atelier is a small alterations workroom for wedding and
  formal wear. It does bridal gown hems, bustles and take-ins, bridesmaid and formal dress
  alterations, and suit and tuxedo adjustments for the wedding party. Its visitors are couples, their
  bridal parties and formal-event guests, usually 2 to 4 months before a date. The site shows common
  alterations, guide prices, how fittings are spaced before the event, and turnaround times. This is
  a **sample for the Jamstacks gallery**, and every detail is fictitious.
- Visitor priority — The home page first answers: *"What will my alterations cost, and when do I
  need to start fittings for my date?"* The single primary action is **Enquire about a fitting**,
  which goes to Contact. The secondary action is **See guide prices**, which goes to `/alterations/`.
- Business details (stored once in `content/business.ts`):
  - Email: `fittings@hemandhush.example` (always visible)
  - Phone: `(03) 5550 1846`, from the reserved fictional range (optional; blank hides it)
  - Address: Shop 14, The Block Arcade, 282 Collins Street, Melbourne VIC 3000 (a fictional shop
    inside a public landmark arcade)
  - Hours, structured as weekday → open/close, with no overnight spans:
    | Day | Hours |
    | --- | --- |
    | Monday | Closed |
    | Tuesday | 10:00–18:00 |
    | Wednesday | 10:00–18:00 |
    | Thursday | 10:00–20:00 (late fittings) |
    | Friday | 10:00–18:00 |
    | Saturday | 09:00–15:00 |
    | Sunday | Closed |
  - Hours note, as its own literal: drop-offs and collections are welcome during opening hours, and
    fittings are by appointment.
  - IANA time zone: `Australia/Melbourne`. Add `"timeZone": "Australia/Melbourne"` to
    `site.config.json`.
  - Currency: AUD, in whole dollars.
- Public metadata:
  - Meta description: "Wedding and formal wear alterations with guide prices, turnaround times and
    a fitting plan that works back from your date."
  - Domain: `next-tailor-editorial.jamstacks.net`
  - schema.org type: `LocalBusiness`. schema.org has no tailor type, so set
    `additionalType: "https://en.wikipedia.org/wiki/Tailor"` and add a `hasOfferCatalog` that is
    derived from the alterations collection, with AUD `priceSpecification` min/max values. Derive
    `openingHoursSpecification` from the hours data.
  - Template ID: `next-tailor-editorial`, type `tailor`, style `editorial`.
  - Gallery name: **Hem & Hush Atelier**
  - Gallery description: "Editorial bridal and formal alterations site with guide prices, a
    turnaround tape measure and a fitting-date planner."

## Pages and content

Navigation: **Alterations · Fittings · Contact**. The wordmark links Home. The header also shows a
compact **Enquire** button.

- Home (`/`):
  - Hero headline, as one plain string: **"Made to fit the day you've planned."**
  - Hero introduction, as one string: "Hems, bustles, take-ins and suit adjustments for weddings and
    formal events, with guide prices up front and a fitting plan that works back from your date."
  - Primary action: *Enquire about a fitting* (Contact). Secondary: *See guide prices*.
  - Sections, in order:
    1. Hero
    2. **Guide prices at a glance**: the featured alterations hung as swing tags on a garment rail,
       linking to the full price list
    3. **The turnaround tape**: the signature band showing how many working days each featured job
       takes, plus the rush note
    4. **Your fittings, counted back from the date**: a teaser of the four fitting stages, linking to
       `/fittings/`
    5. **From the workroom**: a short editorial column on the fabrics and finishes handled (silk,
       lace, tulle, crepe, wool barathea and horsehair braid) and the promise to pin everything on
       the body, never from a photo
    6. **Find us**: hours with the open-now status, the address and phone, and one location sentence
    7. **Tell us your date**: a closing call-to-action band that goes to Contact
- Alterations (`/alterations/`, nav label "Alterations"): the full guide price list.
  1. Page head: "Alterations & guide prices", with an intro saying guide prices become a written
     quote once the garment is pinned at the first fitting
  2. Category jump strip (anchor links to each category)
  3. Four category sheets, in data order: Bridal gowns; Bridesmaids & formal dresses; Suits &
     tuxedos; Pressing & finishing
  4. **How guide prices work**: what moves a price (layers, beading, lace edges, hand-finishing)
     and that the rush surcharge applies only where rush is offered
  5. Closing call to action: *Enquire about a fitting*
- Fittings (`/fittings/`, nav label "Fittings"): when to start, what each fitting involves, and
  turnaround.
  1. Page head: "Fittings, counted back from the date"
  2. **The fitting tape**: the four wedding stages as a countdown tape measure
  3. **Plan your fitting dates**: the date planner (see Interactions)
  4. **What to bring**: a checklist of the shoes, undergarments, accessories and the person who'll
     help with the bustle on the day
  5. **Suits and the wedding party**: suits need one fitting 2 to 3 weeks out, and groups should
     book drop-offs together
  6. **Turnaround and rush**: standard working days, when rush is possible and the surcharge (read
     from data), and that rush depends on the workroom's current queue
  7. **Questions**: four or five `<details>` items (Can you alter a gown bought online? Do you
     hand-sew lace? What if my weight changes? Can someone else collect? Do you store gowns before
     the day?)
- Contact (`/contact/`, nav label "Contact"): the enquiry form or the email fallback, the visible
  email, phone, address and hours, and what to include in the message (see Contact below).
- 404: themed as "This seam has come undone", with links to Home and Alterations.

### Core collections

**`content/alterations.ts`**: the owner edits prices, turnaround and availability most often.

- Rush surcharge: `rushSurchargePercent: 40`, stored once.
- Categories (`id`, `name`, `motif`, where `motif` is the pattern-piece art for that sheet):

  | id | name | motif |
  | --- | --- | --- |
  | `bridal` | Bridal gowns | `bodice` |
  | `formal` | Bridesmaids & formal dresses | `skirt-panel` |
  | `suiting` | Suits & tuxedos | `jacket-sleeve` |
  | `finishing` | Pressing & finishing | `hanger` |

- Item fields:
  - `id`: stable kebab-case ID
  - `category`: a category ID
  - `name`
  - `description`: one sentence
  - `priceFrom`: AUD whole dollars
  - `priceTo`: optional, and at least `priceFrom`
  - `turnaroundDays`: working days
  - `rushDays`: optional; leaving it out means no rush
  - `fittings`: the usual number of fittings
  - `available`: boolean
  - `availabilityNote`: required when `available` is false
  - `featured`: boolean, and only available items may be featured

  | id | category | name | description | AUD | days | rush | fittings | available | featured |
  | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
  | `bridal-hem-layered` | bridal | Layered gown hem | Hem every layer, re-setting lace, tulle or horsehair edges by hand. | 180–420 | 15 | — | 2 | yes | yes |
  | `bridal-take-in` | bridal | Take in the bodice | Take in at the side seams and re-fit the lining and boning. | 140–280 | 10 | 5 | 2 | yes | yes |
  | `bridal-bustle` | bridal | Bustle | French or ballroom bustle with ribbon loops and a lesson for your helper. | 90–220 | 7 | 3 | 1 | yes | yes |
  | `bridal-straps` | bridal | Straps & sleeves | Add, shorten or reshape straps, or set in sheer sleeves. | 80–260 | 10 | 5 | 2 | yes | no |
  | `bridal-cups` | bridal | Sew-in cups | Sew bra cups into the bodice lining. | 45–60 | 3 | 1 | 1 | yes | no |
  | `bridal-veil` | bridal | Veil shorten & re-edge | Shorten a veil and finish it with a rolled or lace edge. | 60–140 | 7 | 3 | 0 | yes | no |
  | `bridal-restyle` | bridal | Gown restyle | Redesign a neckline or sleeves, or rework an heirloom gown. | 350–900 | 30 | — | 3 | **no**, note: "Restyles are fully booked until March." | no |
  | `formal-hem` | formal | Formal dress hem | Hem a single-layer or lined formal dress. | 55–110 | 5 | 2 | 1 | yes | yes |
  | `formal-take-in` | formal | Take in a formal dress | Take in the side seams, with zip and lining adjusted. | 65–140 | 7 | 3 | 1 | yes | no |
  | `formal-let-out` | formal | Let out a formal dress | Let out where the seam allowance allows; we check at pinning. | 70–150 | 7 | 3 | 1 | yes | no |
  | `suit-trouser-hem` | suiting | Trouser hem | Plain or cuffed hem, with the break set to your shoes. | 30–45 | 3 | 1 | 1 | yes | yes |
  | `suit-sleeves` | suiting | Jacket sleeves | Shorten or lengthen sleeves; working cuffs cost more. | 50–140 | 5 | 2 | 1 | yes | yes |
  | `suit-waist` | suiting | Jacket waist | Suppress the jacket waist through the back and side seams. | 70–120 | 5 | 2 | 1 | yes | no |
  | `suit-trouser-waist` | suiting | Trouser waist & seat | Take in or let out the waist and seat. | 40–70 | 4 | 2 | 1 | yes | no |
  | `finish-gown-press` | finishing | Gown press & steam | Steam and hand-press a gown, then bag it for the day. | 70–120 | 2 | 1 | 0 | yes | no |
  | `finish-suit-press` | finishing | Suit press | Press a two- or three-piece suit. | 35 | 1 | — | 0 | yes | no |
  | `finish-buttons` | finishing | Buttons & loops | Replace buttons, or rebuild a row of rouleau loops. | 25–80 | 3 | 1 | 0 | yes | no |

**`content/fittings.ts`**:

- Wedding stages, with fields `id`, `name`, `weeksBeforeFrom`, `weeksBeforeTo` (for the window),
  `durationMinutes` and `whatHappens` (one sentence):

  | id | name | weeks before | minutes | what happens |
  | --- | --- | --- | --- | --- |
  | `consultation` | Consultation & pinning | 12–10 | 45 | We pin the gown on you and give you a written quote. |
  | `second-fitting` | Second fitting | 6–4 | 30 | We check the take-ins and the hem with your shoes on. |
  | `final-fitting` | Final fitting | 3–2 | 30 | A last check, and a bustle lesson for your helper. |
  | `collection` | Collection | 1–0.5 | 15 | Pressed, bagged and ready to go. |

- Planner thresholds: `latestStandardWeeks: 8` (later than this means "ask about rush") and
  `minimumWeeks: 3` (later than this, the planner says to email first).
- Suit stage: one fitting 3–2 weeks before (`suit-fitting`).
- What to bring, as a list of strings: the shoes you'll wear; the undergarments you'll wear; any
  belt, sash or jewellery that sits on the gown; the person who'll do your bustle on the day.

### Contact

- The form is for **fitting appointment and alteration enquiries**.
- Intro copy: "Tell us about your garment and your date. We'll reply with suggested fitting times,
  and an appointment is only confirmed once we've replied with a time."
- Suggested message contents (`usefulToInclude`, shown beside the form as a docket list):
  - your event date
  - the garment(s), and where they were bought
  - the alterations you think you need
  - the days and times that suit you for fittings
  - how many people in your party need alterations
- The public email is always visible. The phone, address and hours are shown from
  `content/business.ts`.
- Wording rule: appointments, quotes, rush jobs and group fittings are *enquiries*. No copy says
  "booked", "reserved" or "confirmed" before the atelier replies. The planner's output is
  "suggested dates to mention in your enquiry".

## Design and behavior

- Visual direction — **"Pattern paper & tape measure"**: a bridal fashion-magazine spread laid out
  on a tailor's cutting table.
  - Layout:
    - Asymmetric editorial grids with a wide gutter and hanging captions.
    - Oversized numerals for prices, days and weeks.
    - Sections sit on sheets of pattern tissue, with dashed seam lines, notch marks and grainline
      arrows as rules and dividers.
  - Typography (self-hosted via npm):
    - **Castoro Titling** (`@fontsource/castoro-titling`): display, headlines and the wordmark
    - **Castoro** (`@fontsource/castoro`, including italic): body, intros and pull quotes
    - **Xanh Mono** (`@fontsource/xanh-mono`): tape numerals, prices, ticket labels and small caps
      metadata
  - Palette, as tokens in light, media-dark and explicit-dark blocks:

    | token | light ("cutting table by day") | dark ("evening-wear workroom") |
    | --- | --- | --- |
    | `paper` (bg) | `#F5F0E6` | `#16141A` |
    | `tissue` (surface) | `#ECE3D1` | `#221F27` |
    | `ink` (text) | `#1F1B1E` | `#EEE7DA` |
    | `muted` | `#6A6158` | `#A89F93` |
    | `primary` (garnet thread, white button text) | `#8A1F3D` | `#A3294C` |
    | `primary-hover` | `#6F1830` | `#B8355B` |
    | `chalk` (tailor's chalk blue: marks, links in dark) | `#3D5A88` | `#93ADD8` |
    | `tape` (tape measure yellow, ink text only) | `#E6C04A` | `#D2AC3A` |
    | `brass` (pins, rail) | `#A9843A` | `#C9A458` |
    | `line` | `#D5C8B0` | `#3A3540` |

  - Textures:
    - Light: pattern paper with a faint 1-inch dot-and-cross grid (CSS background), plus a
      tissue-paper edge on sheets.
    - Dark: charcoal suiting with a faint pinstripe, where the grid becomes chalk dots.
  - Signature element: **the tape measure**.
    - A cloth tape (yellow, with ink ticks and mono numerals) is the site's ruler.
    - On Home it carries turnaround days: dressmaker pins mark each featured job at its day.
    - On Fittings it counts down the weeks to the date, with pins at each fitting stage.
    - On Alterations each item has a mini tape segment showing its turnaround.
    - On hover or focus, a pin lifts slightly and its label underlines.
- Artwork — all inline SVG components.
  - Shared style:
    - 1.25px tailor's-pencil ink line.
    - Flat fills from the palette, with tissue-paper translucency (overlapping 70–85% opacity fills).
    - Dashed chalk-blue strokes for chalk marks.
    - Brass pinheads.
    - No gradients except a soft fold shadow.
    - In dark mode, lines switch to chalk-white and fills to the dark tokens, keeping the same
      character.
  - Pieces:
    1. **HeroDressForm**: a dress form on a turned wooden stand wearing a half-pinned gown. There
       are chalk lines on the bodice, pins along the hem, a tape measure draped over the shoulders
       and trailing off the right edge, a pin cushion and shears at the base, and a pattern-tissue
       sheet behind. A blank woven garment label sits at the nape; the business name is live HTML
       overlaid on it (see Design for replaceable copy).
    2. **TapeMeasure**: a reusable, parameterised tape. It takes a length, unit ticks, numeral
       labels (generic numbers only), pinned marks and orientation (horizontal or vertical), and
       has a curled end-tab with a brass tip.
    3. **GarmentRail + SwingTag**: a brass rail with string-hung swing tags. Each tag is a blank
       card with a punched eyelet, and its text is HTML.
    4. **PatternPiece motifs** (one per category): a bodice, a skirt panel, a jacket sleeve and a
       hanger. Each is an outlined pattern piece with notches, a grainline arrow and a dashed seam
       allowance.
    5. **SeamDivider**: a dashed stitch line with notch triangles, and a needle pulling thread
       through at one end.
    6. **WorkroomStillLife**: a thimble, a tailor's chalk triangle, three thread spools, a pin
       cushion with pins and a seam ripper on a fold of fabric.
    7. **FittingBag**: an open garment bag with shoes, a slip and a sash peeking out, for "What to
       bring".
    8. **Icons**: a pin, needle and thread, thimble, shears, hanger, chalk and a spool-clock for
       turnaround, all in a matching line weight.
    9. **UnravelledSpool** (404): a spool on its side with a thread looping and tangling across the
       page to a lone pin.
    10. **OG image** (1200×630, `public/og.png` generated from SVG): the dress form and the tape
        measure on pattern paper, with no text.
    11. **Favicon**: a brass-headed dressmaker's pin.
  - No artwork, OG image or favicon contains the business name, slogan, address, phone, year or
    prices. The tape shows only generic numerals, and labels and tags in the art are blank or carry
    generic words ("ALTERATIONS", "No. 14").
- Page compositions:
  - Header: the wordmark in Castoro Titling, with the "&" set in Castoro italic in garnet (only if
    the name contains "&"; otherwise the name is set plainly). A thin tape strip runs along the
    header's bottom edge as the border. Nav is in Xanh Mono small caps, with the Enquire button in
    primary. On mobile the menu opens as a tissue sheet.
  - Footer: a dark "inside of a garment bag" band with a woven-label wordmark (live text), the
    hours table, the address, the email and phone, and the nav. A SeamDivider sits along the top
    edge.
  - Page heads (Alterations, Fittings, Contact): a title on a tissue sheet, with that page's
    pattern-piece motif bleeding off the right edge and a running mono folio line ("Alterations —
    guide prices", "Fittings — the countdown") like a magazine header.
  - Home:
    1. **Hero**: a 7/5 asymmetric split.
       - Left: a mono kicker ("Wedding & formal alterations"), the huge Castoro Titling headline,
         the italic intro, then the primary and secondary buttons.
       - Right: HeroDressForm on pattern paper. Its tape trails out of the art and runs under the
         hero as a full-width strip.
       - 1440px: the headline spans about 6 columns at around 88px, and the dress form fills the
         right column from the header to the fold.
       - 390px: the wordmark header, then the headline at around 44px, the intro, and both buttons
         stacked (primary first). A cropped dress form (shoulders to waist, with tape and label)
         sits beside the buttons, with the tape strip visible at the bottom of the first screen.
    2. **Guide prices at a glance**: a full-width brass GarmentRail with 6 swing tags (the featured
       items) hanging at slightly varied angles and lengths. Each tag shows the name, a Xanh Mono
       price range and the days. On mobile the rail scrolls horizontally with scroll-snap. The
       section is set on plain paper with an offset title at the left.
    3. **The turnaround tape**: a full-bleed dark band, in either mode, with an oversized horizontal
       TapeMeasure (0–20 working days). Pins with HTML labels mark each featured item's days, and
       a huge "15" numeral lies behind. Below it, a short rush note shows the surcharge from data.
       On mobile the tape turns vertical, with labels on the right.
    4. **Fittings teaser**: an editorial two-column layout. On the left is a big italic pull quote
       ("Start about twelve weeks out. The gown needs time to settle between fittings."). On the
       right is a vertical list of four stages, each with an oversized week numeral, the name and
       duration, linked by a dashed seam line with notches. A link goes to Fittings.
    5. **From the workroom**: a magazine column with a drop cap and two narrow text columns at
       desktop, wrapped around WorkroomStillLife (which floats left and overlaps the section above
       slightly). The fabric list is set as a run-in in small caps.
    6. **Find us**: a tissue sheet pinned at its corners. It holds the hours as a ledger with an
       open-now chip, then the address, phone and the location sentence: "Find us upstairs in the
       arcade, two doors from the glass dome." Spool icons sit beside each row.
    7. **Tell us your date**: a garnet band with a large Castoro Titling line, the primary button
       in white-on-ink inverse, and the SeamDivider as the top edge.
    - No two consecutive sections share a layout or background.
  - Alterations:
    - The page head, then a sticky category jump strip styled as tape segments.
    - Each category is a **pattern sheet**: a tissue panel with its PatternPiece outlined large in
      the background corner. Items are listed as rows along a dashed seam line, each with a notch
      marker. Each row shows the name (Castoro Titling, small), the description, the price in Xanh
      Mono right-aligned ("$180–$420", or "$35" when there's no `priceTo`), a mini TapeMeasure
      segment showing `turnaroundDays`, a "Rush · N days" chip when offered, and fitting count
      icons.
    - Unavailable items stay listed, struck through lightly, with their availability note in garnet
      italic.
    - Sheets alternate between left- and right-weighted.
    - "How guide prices work" is a narrow column with a margin of chalk-mark annotations.
  - Fittings:
    - **The fitting tape**: a full-width horizontal TapeMeasure counting down from 12 to 0 weeks,
      with "Your date" at 0 (a blank brass marker), each stage's window shaded as a chalk bracket,
      and pins with HTML labels. It turns vertical at mobile.
    - **Planner**: a "work docket" panel (a carbon-copy ticket with a perforated stub). It has a
      date input and a results list that fills the docket.
    - **What to bring**: FittingBag art at the left, with the checklist as tag-shaped items at the
      right.
    - **Suits**: a narrow column with the jacket-sleeve motif.
    - **Turnaround and rush**: oversized numerals.
    - **Questions**: `details` styled as folded tissue tabs.
  - Contact: a two-column layout.
    - Left: the hosted form host (or the email fallback) on a tissue sheet.
    - Right: a "work docket" with the message checklist, then email, phone, address and hours. A
      thimble and pin motif sits at the top.
    - At mobile the docket follows the form.
  - 404: UnravelledSpool across the width, the "This seam has come undone." headline and two
    buttons.
  - Print: hide the art, nav and tape, and print the price list and hours cleanly in ink on white.
- Design for replaceable copy:
  - **Hero headline**: "Made to fit the day you've planned." is the single child of
    `Hero.Heading`. The component may style the last word or phrase by splitting the string
    (e.g. italicise the final clause after the last space-separated "the"; if that pattern isn't
    found, set it plainly). It is never hand-split across spans or props. The intro is one string
    in `Hero.Introduction`.
  - **Name**: comes from `site.config.json` in the header, footer woven label, `<title>`, the hero
    garment label overlay and the structured data. The garment label overlay truncates gracefully
    with an ellipsis and keeps the full name in `aria-label`. The "&" styling is derived and
    optional.
  - **Contact details, address and hours**: stored once in `content/business.ts`, and read by Home
    Find us, the footer, Contact and the structured data.
  - **Location mentions**: only the single "Find us" sentence on Home (and its twin on Contact, if
    used) names the arcade. Headlines and other copy stay location-free, and there is no map of the
    real streets.
  - **Lengths**: test a 12-character name ("Thread Rooms") and a 45-character name, a one-line and
    a three-line headline, and a long address. The tag rail, tape labels and woven label must not
    overflow.
  - **Optional facts**: a blank phone hides its rows. A blank address hides the address line and
    the location sentence block. Empty hours hide the ledger and the open-now chip.
- Interactions:
  - **Open-now chip** (Home Find us, footer, Contact):
    - Computed in the browser in `Australia/Melbourne` and refreshed every minute: "Open now ·
      closes 6:00 pm", "Late fittings tonight until 8:00 pm" (Thursday), or "Closed · opens Tue
      10:00 am".
    - The static and no-JS output is the neutral hours table only.
  - **Fitting date planner** (Fittings):
    - The visitor picks an event date. In the browser, the planner lists each stage's suggested
      window as formatted dates in `Australia/Melbourne` ("between 9 Jan and 23 Jan"), where the
      stage names and labels are literals from data.
    - If the date is less than 8 weeks away, it shows the rush note and that some stages will be
      combined.
    - If it is less than 3 weeks away, it says "email us before you visit".
    - Past dates show a gentle validation message.
    - Results are announced in an `aria-live` region.
    - Without JS, the static weeks-before table (the same data) is shown, and the input is hidden.
    - The planner never says the dates are reserved.
  - **Category jump strip** (Alterations): plain anchor links that work without JS. The active
    category is highlighted on scroll when JS is available.
  - **Swing tag rail**: native horizontal scroll with scroll-snap, keyboard-focusable tags and
    links, and no carousel script.
  - **Motion**: tags sway gently once on reveal, pins lift on hover/focus, and the tape strip
    slides in slightly in the hero. All of it is disabled under `prefers-reduced-motion`.
- Acceptance criteria:
  - Visual:
    - At 390px, the first screen shows the wordmark, the headline, the *Enquire about a fitting*
      button and part of the dress form with the tape strip.
    - At 1440px, the hero shows a 7/5 split with the dress form filling the right side and the tape
      running full width beneath.
    - The tape measure appears on Home (hero strip and the turnaround band), Alterations (a mini
      tape on every row) and Fittings (the countdown tape).
    - No two consecutive Home sections share a layout or background. The rail, dark band, two-column
      quote, magazine column, pinned sheet and garnet band are all distinct.
    - The header, footer, page heads, Contact, the 404 and print all use the pattern-paper
      textures, the Castoro and Xanh Mono type and the themed art. Nothing could pass for the
      neutral starter.
    - Dark mode reads as an evening-wear workroom (charcoal with pinstripe and chalk-white lines),
      not an inverted palette. The garnet buttons keep white text at WCAG AA in both modes.
    - No artwork, OG image or favicon contains the business name, slogan, address, phone or prices.
    - Changing the name in `site.config.json`, and the headline and contact details in their single
      sources, updates every occurrence. At 390px with a 45-character name, the header, woven
      label and footer still hold.
  - Brief-specific:
    - Alterations data tests check:
      - unique kebab-case IDs
      - every `category` exists
      - `priceFrom` is a positive integer
      - `priceTo` is at least `priceFrom` and at most 2000
      - `turnaroundDays` is between 1 and 60
      - `rushDays` is less than `turnaroundDays` when present
      - `fittings` is between 0 and 4
      - every unavailable item has an `availabilityNote`
      - featured items are available, and there are 4–8 of them
      - every failure message names the item ID
    - Fittings data tests check that stage windows are ordered and non-overlapping, that
      `weeksBeforeFrom` is at least `weeksBeforeTo`, and that the planner thresholds are ordered
      (`minimumWeeks` < `latestStandardWeeks`).
    - Planner tests cover:
      - a date 16 weeks out (all stages in the future)
      - 6 weeks out (rush note)
      - 2 weeks out (email first)
      - a past date
      - a date across the Melbourne DST change (first Sunday of April and of October), where the
        computed calendar dates must not shift by a day
    - Hours tests cover:
      - open/closed at 09:59, 10:00, 17:59 and 18:00 on Tuesday
      - Thursday's late close at 19:59 and 20:00
      - Saturday's 15:00 close
      - Sunday and Monday closed, with the next opening on Tuesday
      - the DST transition weekends
      - a validation failure if any close time is not after its open time (no overnight spans)
    - Structured data tests check that the offer catalog prices match `content/alterations.ts` in
      AUD, and that the inline JSON is escaped.
    - Wording: no visible copy outside quoted FAQ answers uses "booked", "reserved" or "confirmed"
      for appointments, except "only confirmed once we've replied". A test greps the built HTML.
    - Owner edit, end to end: change `bridal-bustle` to `priceFrom: 100` and `available: false`
      with a note. Rebuild and check that the swing tag disappears from Home, the Alterations row
      shows the note and new price, and the structured data updates. Then revert.
    - The rush surcharge appears only from `rushSurchargePercent`; grep finds no hard-coded "40%".
