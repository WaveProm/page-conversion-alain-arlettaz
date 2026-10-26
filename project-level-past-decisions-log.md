# Past decisions

Append only. One row per decision. A row is never edited or deleted, a reversal is a new row.

A row exists when a problem was raised and a decision closed it. Nothing else gets a row.
Problem and decision are one line each. An error code, a trace id or a ticket number goes in Ref, never the error itself.

| Date | Problem | Decision | Ref |
| ---- | ------- | -------- | --- |
| 2026-10-04 | Google must leave the site while its lines stay recoverable, and the house rule forbids comments | Every Google line is commented out in place, Gray's explicit exception to the no-comment rule, for those lines only | brief aa-implement |
| 2026-10-04 | `/mlpc` holds no Google tag, only legal prose and the flags of the stack it describes | The Google and consent flags are commented out, which hides their paragraphs; the remaining prose that names Google is left for Gray to reword | |
| 2026-10-04 | The floating badge is a TypeScript folder and the project is JavaScript | `typescript`, `@types/react` and `@types/node` are added at the scaffold's versions, and `tsconfig.json` carries the `@/*` alias; the project's own files stay JavaScript | |
| 2026-10-04 | The artifact shows upright badge lines and a gold motif, action-badge v1.3.0 renders neither | The badge is copied from v1.4.0 with `upright` and `gildedIcon`, Gray's decision | inbox 002, 003 |
| 2026-10-04 | Stripping every metadata block from the JPGs would drop the colour profile, and `painting-3.jpg` carries a non sRGB one | The lossless pass keeps the ICC profile and strips the rest, and a progressive file stays progressive | |
| 2026-10-04 | SF Pro Rounded on `body` would also restyle the old pages, kept as they were | The font is applied on the root element of the two new pages | |
| 2026-10-04 | The artifact frames the hero visual with a script that measures the image | Three `object-position` steps keep the right part in view, with no script | |
| 2026-10-04 | iOS share targets keep the text or the link unpredictably when both are shared | The share button hands over the page link alone, then falls back to copying it | research-share-button.md |
| 2026-10-04 | Gray dictated the words a share carries, and the link alone dropped them | The share button sends the title « On va peindre ensemble ? », the text « Tu viens avec moi ? » and the page address without its query string; the copy fallback still copies the address | inbox 004 |
| 2026-10-04 | Gray saw no icon beside « Inscris-toi facilement en 15 secondes » in Safari; the file is served and it renders in headless WebKit and Chromium, so the cause is not proven | That icon loads eagerly, as every icon does in the artifact, instead of waiting for the scroll | inbox 005 |
| 2026-10-04 | Gray wants every mobile h2 on two lines at most and « Des cours pour chacun » on one | The heading size follows the content width, 0.092 × (100vw - 2rem) capped at 2.25rem, set by the longest title « En plus, tu repars avec ta première œuvre d'art ! » with a 4 % margin; sub-titles and table headings derive from it at 28/36 and 20/36 | inbox 004 |
| 2026-10-04 | The mobile hero must show the left polaroid whole, which no `object-cover` crop of a portrait screen can | On mobile the hero image box is twice the screen width, starts at its left edge and is centred vertically, so the left half of the image fills the width | inbox 004 |
| 2026-10-04 | With a 1rem gutter, the tilted course card passes the screen edge by under a pixel from 414px | The section column clips horizontal overflow with `overflow-x: clip`, which keeps vertical overflow and the sticky watermark | inbox 004 |
| 2026-10-04 | The « Oui » pill needs a white checkmark and the project's file is green | The green file is turned white with `brightness-0 invert`; its tick is cut out of the circle, so the pill's green shows through | inbox 005 |
| 2026-10-04 | Gray found the « Oui » pill too loud on the confirmation page | « oui » is written in the page green with the green checkmark after it, as beside « Tout le matériel est fourni », and the `accept` colour leaves the theme | inbox 007 |
| 2026-10-26 | The combination link of sanzo-wada.dmbk.io answers 404 to a direct request, the site routes on the client | The combination is read from the site's JSON API, assets/colors.json, where 85 holds Vinaceous Tawny #c74300 and Antwerp Blue #008aa1 | inbox 003 |
| 2026-10-26 | #c74300 on the dark hero reads at 2.6:1, under the 3:1 floor for large text | The hero accent, the « confirmer » accent and the confirmation links take Antwerp Blue #008aa1, the second colour of the combination | inbox 003 |
| 2026-10-26 | The light grey must be the one of the J.W. Anderson footer | `footer#footer` computes to oklch(0.96 0.0093 106.57), #f2f2eb, read headless and confirmed on the screenshot's pixels | inbox 005 |
| 2026-10-26 | SF Pro ships as separate Text and Display cuts, one per size range | Three woff2 subsets are instanced from the variable SF-Pro.ttf at 400, 500 and 700 with the optical size axis kept, so the browser picks the cut by font size | inbox 003 |
| 2026-10-26 | The paper textured card would keep the blue thickness of the course card | The new page sets paper tones on the card's surface properties from its stage element; the CSS module and the former page's card stay as they are | inbox 007 |
| 2026-10-26 | The share button is shared with the former page, which keeps its look | `ShareButton` takes `onDark`, the white square outline of the confirmation; without it the blue pill of the former page renders | inbox 003 |
| 2026-10-26 | The J.W. Anderson page shows no static orange element; its orange is the full-screen menu surface | `--color-core-orange`, oklch(.72 .1931 48.62), read on `div.group/menu[data-show=true]` once the menu is opened headless, renders rgb(255, 118, 5), #ff7605 | inbox 008 |
| 2026-10-26 | White on #ff7605 reads at 2.68:1 | Kept on the human's instruction for the buttons and the orange band; the card and the badge take dark inks instead, #182038 and #7a1a10 | inbox 008, 011 |
| 2026-10-26 | The bands must reach the viewport edges while the content column keeps its left margin for the watermark | The sideways clip moves from the column to `main`, the watermark column takes `z-10` as an overlay, and each band bleeds by `--band-inset`, the column's left offset plus its gutter | inbox 008 |
| 2026-10-26 | The card's price colours are hard coded in its CSS module, shared with the former page | `.lead`, `.price` and `.was` read `--card-lead`, `--card-price` and `--card-was` with their former values as defaults; the new page sets them from its stage element | inbox 011 |
| 2026-10-26 | The badge motif knows gold only | A `silveredIcon` prop and a `.silvered` class mirror the gilded ones with grey stops | inbox 011 |
| 2026-10-26 | The reference call to action of heronaiapp.com has square corners, a dashed white divider and a stroked arrow | The call to action keeps square corners, takes the divider and the arrow as an imported SVG, at a larger size | inbox 012 |
| 2026-10-26 | The painting asked for the hero lives in `src/assets/images`, not in `public/` | The existing import `bluePortrait` is referenced; no file is copied | inbox 013 |

<!-- | 2026-08-30 | Build fails on the host, passes locally | Node pinned to 22 in .nvmrc and engines | ERR_REQUIRE_ESM | -->
