# Calendar Assignment Todo

## Scope
- Milestone 1 only: build a frontend-only experience that loads into a cinematic wall calendar scene and then zooms into an interactive dates-focused view on click.
- Defer full range selection, notes authoring, and gesture-driven month flipping to later milestones, but structure the code so those features can be added cleanly.
- Assumption: use `Next.js` with the App Router and TypeScript because the brief allows React/Next.js and this keeps the project deployable and presentation-ready.

## Plan
- [x] Read the assignment brief, reference image, and flip interaction notes.
- [x] Scaffold a fresh frontend project in this repo.
- [x] Build a wall-calendar hero view inspired by the provided image.
- [x] Implement the entry animation.
- [x] Implement the focus transition.
- [x] Keep the calendar grid custom-built without using a calendar component library.
- [x] Prepare the component structure for later additions.
- [x] Verify the app runs locally and review the result against the brief.

## Review Notes
- Built the project as a Next.js App Router frontend with a custom calendar grid and no calendar component library.
- Implemented the staged wall-calendar overview, glow treatment, hanging hardware, and scenic artwork with CSS rather than a prebuilt template.
- Implemented a load-in animation from an angled 3D presentation state and a click-to-zoom transition into the detail calendar surface.
- Added month navigation and single-day selection as a foundation for the later date-range selection milestone.
- Verification completed with `npm run build` and `npm run lint`.
