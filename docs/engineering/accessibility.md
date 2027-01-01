# Study Buddy accessibility audit

The production build passed 34 Playwright tests across Chromium and WebKit. Axe reported no violations at 44 named checkpoints in each browser. These results cover the tested states and do not establish WCAG conformance.

## Findings and fixes

1. **Navigation and reading order.** Added route titles and skip links for the landing page and practice app. The pilot identifies its banner, progress and privacy regions. Sign-in labels stay visible after typing. Copy buttons include the displayed code in their accessible names and announce success.
2. **Profile and practice.** Named the weekly goal indicator. Grouped answer options support arrow keys. Invalid answers have linked error text and the guided lesson focuses the first missing response. Focus follows changes of practice question. Selected options use visible marks as well as colour.
3. **Working out.** The phone board traps focus while the background is inert. A wider layout keeps the lesson available alongside the board. Notes and stickers can be moved with buttons as well as by dragging. Keyboard users can enter a note, move it, save it and return to their answer. Freehand strokes still use pointer input.
4. **Dialogs and deletion.** Help, saved work and destructive confirmations use Radix portals. Cancel receives initial focus in destructive confirmations. Escape closes only the top dialog, including when a clear-board prompt overlays the mobile board.
5. **Reporting and sharing.** Family reports retain language attributes. Expandable data, review and advisor sections expose their state. Learners can toggle shared details with Space and review the resulting text. Homework and advice checks use mocked responses.

## Repeat the checks

Run the commands in the [README](../../README.md#accessibility-checks). The [audit helper](../../tests/accessibility.ts) runs axe on the page or on the active modal after checking that the background is inert. It checks document overflow and captures screenshots. Browser tests cover 320 and 375 CSS pixel layouts, an 820 pixel tablet, a 1440 pixel desktop and increased text spacing at 720 pixels. Chromium also exercises forced colours. Keyboard tests cover skip links, radio groups, checkboxes, disclosures, validation, dialog focus and board editing.

## Manual verification still needed

- Use VoiceOver on an iPad and NVDA on Windows to verify spoken names, question changes, mixed-language reports, live updates and focus restoration.
- Check physical touch targets, switch control, stylus behaviour and browser zoom on real devices. Verify that a long note remains readable and that the on-screen keyboard does not cover the answer field.
- Review dynamic maths explanations and any learner-created drawing with a human. Automated checks cannot determine whether an illustration or text alternative communicates the intended reasoning.
