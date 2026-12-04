# Design and technical documentation

## 1. Project purpose and brief alignment
The supplied brief asks for five HTML pages (Home, Services, Inspections, Offers and Book a Service), HTML5, CSS and JavaScript, a blue visual theme, a JavaScript-validated contact form, a hover colour change on the booking button, and submission of the five pages with `style.css` and `script.js`.

This implementation includes all five pages, one shared stylesheet and one shared script. The page structure, content hierarchy and visual language follow the supplied reference screenshots: a dark utility strip, white navigation, blue hero/banner areas, pale-blue content panels, card-based content and a dark footer.

## 2. Information architecture
- Home: introduction, primary booking action, service highlights and trust information.
- Services: six service cards with descriptions and indicative starting prices.
- Inspections: three inspection types and a checklist of inspection considerations.
- Offers: three promotional cards and terms/supporting information.
- Book a Service: contact details and validated booking request form.

Every page uses the same header, navigation and footer. The primary navigation is consistent and the current page is identified with `aria-current="page"`.

## 3. Design system / style guide
| Token | Value | Purpose |
|---|---|---|
| Navy | `#17232f` | Utility bar, footer and offer cards |
| Primary blue | `#075985` | Main actions and emphasis |
| Secondary blue | `#0b6f9f` | Links and hover states |
| Pale blue | `#e2f3fc` | Page banners and information panels |
| Yellow | `#ffc629` | Primary booking call-to-action |
| Body ink | `#18232d` | Main text |
| Muted text | `#5c6872` | Supporting text |
| Border | `#dce4e9` | Card and form boundaries |

Typography uses a system sans-serif stack for fast loading and familiar rendering. Cards use consistent spacing, rounded corners and restrained shadows. Buttons have clear hover and keyboard-focus states. The layout uses CSS Grid and flexible containers, with breakpoints at 800px and 560px.

## 4. Responsive and interaction behaviour
- Desktop navigation is horizontal; on smaller screens it becomes a collapsible menu.
- Three-column card layouts become two columns and then one column.
- The booking form changes from a two-column page layout to a single column on narrow screens.
- Buttons change background colour on hover and have a visible `:focus-visible` outline.
- Reduced-motion preferences are respected.

## 5. Form validation and data handling
The form checks:
1. Full name contains at least two characters.
2. Phone contains 8–15 digits after punctuation is removed.
3. Email matches a basic email pattern.
4. A service option has been selected.
5. Vehicle details/preferred date contains at least ten characters.

Errors are shown beside fields, `aria-invalid` is updated, and focus moves to the first invalid field. A valid request is saved in local browser storage and a clear confirmation message is displayed. This is intentionally a client-side demonstration only; a production booking system would require a secure server endpoint, server-side validation, privacy notice and appropriate data handling.

## 6. Semantic and accessibility decisions
The pages use landmarks (`header`, `nav`, `main`, `footer`), one main page heading, meaningful heading order, form labels, descriptive button text, keyboard focus styling, a skip link, live status feedback and accessible menu state. Emoji are decorative and marked `aria-hidden="true"`. These practices are intended to improve navigability and inclusive access; automated checks alone cannot establish full conformance, so manual keyboard and screen-reader testing is still required.

## 7. Wireframes and design journey
The accompanying SVG wireframes in this folder describe the low-fidelity layout structure for all five pages. The reference screenshots in the task PDF were used as the visual target. The implementation then applies one reusable header/footer, common colour tokens and responsive card/form components across the site.

## 8. Project management / repository workflow
Suggested milestones:
1. Interpret brief and map page structure.
2. Create shared semantic HTML shell and navigation.
3. Build the five page-specific content areas.
4. Implement responsive CSS and shared design tokens.
5. Add mobile navigation and booking form validation.
6. Test page links, breakpoints, form errors, focus and console.
7. Package source, documentation and evidence.

Suggested issue board columns: Backlog → To do → In progress → Review/testing → Done. Example tasks: build navigation; implement home hero; create service cards; build inspection layout; create offers; implement booking validation; test mobile layout; write documentation. Record actual work and dates in your own GitHub Projects board. The included README has a suggested commit sequence; create real commits and capture genuine evidence before submission.

## 9. Evaluation limitations
The supplied task does not specify a real business backend, appointment calendar, map integration, branding assets or final legal offer terms. Prices, contact details and promotional terms are illustrative sample content. Replace them with approved information if the project is intended for a real business.
