# Atwell Path

A private web app for planning the Atwell kids' homeschool path toward Lone Star College dual credit. See `CLAUDE.md` for the full brief.

## v1 (Dec 2026)
- Kid picker on open. Joshua's pages are live; Hallie and Parks show "Coming soon".
- Joshua's home: MAP snapshot, subjects (tap to zoom into a subject's path from 5th to 12th), open decisions, next-quarter focus.
- Route map (strands that change by route, writing fork preview, focus and zoom), year plan grid, and the writing decision helper.
- Tap any curriculum or course for a description (shared catalog in `src/data/catalog.js`).
- Dark mode by default with a light toggle. Theme, route and "lean this way" choices are saved on the device.

## Run it
```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

## Where things live
- `src/data/kids.js`: kids, routes, Joshua's subjects and plan data
- `src/data/decisions.js`: decision helper content
- `src/data/catalog.js`: descriptions shown in the info modal
- `src/screens/`: Home, RouteMap, YearPlan, Decision, KidPicker
- `src/components/Shell.jsx`: top bars, step chips, info modal

## Next up
- Sync between Michael's and Amanda's devices (hosted on Netlify with a small shared database such as Supabase)
- Quarterly review flow with saved history
- Hallie and Parks once their curriculum and MAP reports are in
