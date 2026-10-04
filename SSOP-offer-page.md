# SSOP offer page

Spec: artifact « Offre Alain Arlettaz », version 73 (1791143432-b758).

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| --- | --- | --- | --- | --- | --- |
| Outcome of a share attempt | `navigator.share`, `navigator.clipboard`, `document.execCommand` in the visitor's browser | `ShareButton`, which shows « Lien copié » | `shareLink` in `src/components/shareLink.js` | `"shared" \| "copied" \| "unavailable"` | « Lien copié » shown while the clipboard holds nothing |
| Pointer position | `pointermove` on the document | the course card's two aim variables | `aimToward` inside `src/components/courseCard/startCardMotion.js` | `{ x, y }`, each clamped to -1..1 | a card tilted past its maximum angle |
| Images, icons, fonts | files under `src/assets` and `src/fonts` | `next/image`, `next/font/local`, CSS `url()` | the bundler, at build | `StaticImageData`, font class name | a path to a file that does not exist |
| Contact card | `public/alain-arlettaz.vcf` | the visitor's contacts app | the `headers` rule of `next.config.mjs` | `text/vcard; charset=utf-8` | the card shown as plain text |

## Order

| Produces | Needs | Parameters | Returns | File |
| --- | --- | --- | --- | --- |
| `sfProRounded` | the three subset files | none | font object (`className`) | `src/fonts/sfProRounded.js` |
| `BookingAction` | checkmark icon | none | the booking link and its two lines | `src/components/bookingAction.js` |
| `Testimonial` | nothing | `children` (the quote), `author` | a quote with its author | `src/components/testimonial.js` |
| `startCardMotion` | nothing | `scene` (element) | a stop function | `src/components/courseCard/startCardMotion.js` |
| `CardMotion` | `startCardMotion` | `children` | the scene element, moving | `src/components/courseCard/cardMotion.js` |
| `CourseCard` | `CardMotion`, the style module, sparkles, paintbrush and mark files | none | the 3D course card | `src/components/courseCard/courseCard.js` |
| `shareLink` | nothing | `url` | the outcome of the attempt | `src/components/shareLink.js` |
| `ShareButton` | `shareLink`, share and checkmark icons | none | the share button and its status | `src/components/shareButton.js` |
| `ActionBadge` | copied from action-badge v1.3.0 | `lines`, `icon`, `background`, `sectionId` | the floating badge | `src/action-badge/` |
| `CalCalendar` | already in the project | none | the Cal.com embed | `src/components/cal.js` |
| new `/` | `sfProRounded`, `BookingAction`, `Testimonial`, `CourseCard`, `ShareButton`, `CalCalendar`, `ActionBadge` | none | the page | `src/app/page.js` |
| `/confirmation` | `sfProRounded` | none | the page | `src/app/confirmation/page.js` |

Edges: `CardMotion` needs `startCardMotion`; `CourseCard` needs `CardMotion`; `ShareButton` needs `shareLink`; both pages need `sfProRounded`; `/` needs every component.

Sort:

1. `sfProRounded`, `BookingAction`, `Testimonial`, `startCardMotion`, `shareLink`, `ActionBadge` (copy)
2. `CardMotion`, `ShareButton`
3. `CourseCard`
4. `/confirmation`, `/`

## Checks

| Module | Change it confines | What a caller must know |
| --- | --- | --- |
| `sfProRounded` | which font files and weights the built pages load | apply `className` on the page root |
| `BookingAction` | the wording, look and target of the booking call to action, shown six times | the page holds an element with id `calendrier-de-reservation` |
| `Testimonial` | how a quote and its author are set, shown for 17 reviews and 7 press quotes | `children` is the quote, `author` the signature line |
| `startCardMotion` | how the card moves: follow the pointer, sway on touch screens, settle | pass the scene element, call the returned function to stop |
| `CardMotion` | where the browser boundary of the card sits | wrap the card's markup in it |
| `CourseCard` | the look and copy of the 3D course card | it fills the width of its parent |
| `shareLink` | which browser capability carries the link, in which order | call it inside the tap, read the outcome |
| `ShareButton` | the share button, its status line and how long it shows | none |

## Ownership

| Fact | Owner | Readers | Writer |
| --- | --- | --- | --- |
| The link was just copied | `ShareButton` | `ShareButton` | `ShareButton` |
| Where the course card aims | the pose inside `startCardMotion` | the card's style module, through two CSS variables | `startCardMotion` |
| Where the badge aims | `src/action-badge` | its style module | `src/action-badge` |

## Amendments

- 2026-10-04: `ActionBadge` is copied from action-badge v1.4.0 instead of v1.3.0, with its two flags `upright` and `gildedIcon`, Gray's decision.
- 2026-10-04: the anchor of the booking section is `booking`, an English id, where the artifact wrote a French one.
