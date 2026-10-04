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

<!-- | 2026-08-30 | Build fails on the host, passes locally | Node pinned to 22 in .nvmrc and engines | ERR_REQUIRE_ESM | -->
