# Visual Test Plan

Use Playwright with a fixed viewport, reduced motion, stable demo clock and known event cursor. Compare the 27 current design captures and eight earlier reference scenes plus blocked approval, aborted replay, benchmark miss, expired passport and site B. Check desktop 1440×900, 1280×800, 1024×768, tablet 720×960 and mobile 390×844. Pin fonts and renderer for comparable images. Check overlap, readable legends, focus, keyboard, 200% zoom, color-independent status and fallback. Do not use masks for decision content or blindly replace image baselines.

## Practical review sequence

1. Capture each [reference state](../experience-design/screen-catalog.md) against the unchanged Studio. Save viewport, browser build, fonts, device scale, route, interaction sequence, source, snapshot and frame sequence. Keep platform-specific sets separate.
2. Freeze the timeline at a documented event. For the twin compare projected object positions and visible selection against recorded poses. Use a fixed camera and a stable renderer for screenshots. A screenshot cannot establish a correct pose.
3. Recreate each state after the change. Check component bounding boxes for off-screen primary actions and overlapping panels. Test keyboard-only completion and focus recovery. Repeat with remote fonts blocked, motion reduced and the plan renderer forced.
4. Review original, candidate and diff side by side. Reject missing status, hidden authorization scope, clipped text, mismatched event time and inaccessible dialogs irrespective of overall pixel count. Document the smallest justified change. Require separate review for baseline updates.
5. Store images and the review verdict under evidence/visual-verification by build, browser, viewport and state. Mask only truly variable irrelevant content. A new image alone is never approval.

The shipped @visual checks cover three layouts and a two-lane renderer check. Add the other states and reviewed baselines as part of PG-17.4.
