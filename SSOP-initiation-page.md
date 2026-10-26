# SSOP initiation page

## Shapes

| Data | Origin | Destination | Boundary | Shape | Illegal state it forbids |
| ---- | ------ | ----------- | -------- | ----- | ------------------------ |

## Order

| Produces | Needs | Parameters | Returns | File |
| -------- | ----- | ---------- | ------- | ---- |
| CallToAction, CallToActionLink, CallToActionDetail | checkmark icon | children | the booking pill, its detail line, their column | src/components/callToAction.js |
| SideVisualSection | | children, visual, label | a two column section, copy beside its visual | src/components/sideVisualSection.js |
| ShareButton | shareLink | path | the share pill, sharing the page at path | src/components/shareButton.js |
| Page | CallToAction, SideVisualSection, CardMotion, card styles, Testimonial, CalCalendar, ActionBadge, assets | | the route / | src/app/page.js |
| Confirmation | ShareButton, assets | | the route /confirmation | src/app/confirmation/page.js |

Edges: Page needs CallToAction and SideVisualSection. Confirmation needs ShareButton.

1. CallToAction, SideVisualSection, ShareButton
2. Page, Confirmation

## Checks

| Module | Change it confines | What a caller must know |
| ------ | ------------------ | ----------------------- |
| CallToAction | how the booking call to action is drawn and where it points | the three pieces nest, the link text and the detail text are written as children |
| SideVisualSection | how copy and a visual sit side by side at each width | copy is children, the visual is a node, a label names the section to assistive tech |
| ShareButton | what a share carries and how the link is copied when sharing is unavailable | path is the page to share, the current one by default |

## Ownership

| Fact | Owner | Readers | Writer |
| ---- | ----- | ------- | ------ |
