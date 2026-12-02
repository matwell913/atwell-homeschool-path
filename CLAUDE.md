# Atwell Homeschool Path

A private web app for Michael and Amanda Atwell to plan their three homeschooled kids' education long-term, with the goal of Lone Star College dual credit (ideally an associate degree by high school graduation).

Planning board: https://claude.ai/artifact/TJJMW4bWK3WsSytYGiMxCH

## Who uses it
- **Michael and Amanda only.** The kids do not see it.
- Amanda runs the day-to-day homeschooling. This app is Michael's way to stay involved in the **big picture**, not the lesson-by-lesson details.
- They do a **quarterly review per kid** together.
- It is a **web app** they both open on their iPhones and Macs, so data must sync between them (shared login or a simple shared backend).
- It is separate from the Atwell Family Planner and has no integration with it.

## The kids (2026–27 school year)
| Kid | Grade now | Class of | Strengths / interests |
|---|---|---|---|
| Joshua | 5th | 2034 | Strong in math, good at science, likes games and Minecraft Education. Possible engineering direction. |
| Hallie | 3rd | 2036 | Creative. Strong writing and storytelling. Does acting, but don't steer her toward acting as a career. |
| Parks | 1st | 2038 | Seems engineering-minded, likes sports. Still early. |

All three are on grade level.

## Goals and principles
- **Flexible, never forced.** Each kid has a path they can move between:
  1. Associate degree by graduation (the ideal)
  2. A few college classes
  3. High school only
- **Encouraging tone.** Use positive language and next steps. Never use "behind", red warnings or guilt-inducing counts.
- Keep it big picture: subjects, levels, milestones and quarterly progress.

## Lone Star College dual credit: facts to design around
Sources: lonestar.edu homeschool dual credit pages, checked Nov 2026. Re-verify before relying on them.
- Home college is **LSC-Montgomery** (Conroe). Nearby options are LSC-Conroe Center and LSC-Magnolia Center, which is a satellite of LSC-Montgomery. The family lives in Montgomery, TX, and hasn't picked a campus yet.
- Homeschoolers must have a **graduation plan**. A course is only eligible for dual credit if it's on that plan.
- They need a **homeschool transcript**, typed and signed by the homeschool administrator.
- **Readiness scores:** PSAT, SAT, ACT or TSI (TSIA2) can qualify a student. The initial TSI is free, and retests are about $10 per section.
- Eligible courses are in the Lone Star core curriculum, CTE/workforce, or foreign language.
- Students must keep a **C or better** in every dual credit course to stay eligible.
- Tuition is waived for approved dual credit courses. Fees and textbooks are not covered.
- An associate degree is about 60 credit hours, roughly 20 courses. Reaching it by graduation realistically means starting a course or two in 9th or 10th grade and using summers.

## Assessments
- The kids take the **MAP Growth** test each spring. Its RIT scores are comparable over time, so chart growth per subject across years.
- Later, track PSAT, SAT and TSI results alongside MAP.

## Design direction (decided Dec 2026)
Design canvas with concepts: https://claude.ai/artifact/2wP47jTQ1PyGeRSgcpCWbn (the "Home" artboard is the chosen direction)
- **Home screen = the quarterly review view**, with a switcher for Joshua, Hallie and Parks. From there you drill in: tap a subject to see its path from 5th grade to graduation, and open the **Route map** (branching strands that change by route) and the **Year plan** grid as deeper views.
- **Dark mode by default**, with a light/dark toggle.
- It should feel slick, modern and Apple-like, not "schooly". Use the system font stack (`-apple-system`, SF Pro, Inter as fallback), near-black surfaces (#000 / #1C1C1E / #2C2C2E), one blue accent (#0A84FF dark, #0071E3 light), Apple-style green and orange for status, rounded 20px cards and pill buttons.
- **Neutral and scalable:** every section works for any kid, with a friendly empty state when there's no data yet. Nothing is hardcoded to one kid; for example, "Open decisions" is a general list, not "decide writing".
- **Modular per kid:** each kid's page is built from sections that can be added, removed or reordered, and a kid can have a custom section or view of their own. Expect the three kids' pages to differ over time.
- Status words stay encouraging: Strong, Steady, Growing.

## Features (v1 → later)
1. **Kid pages:** current curriculum by subject (with level), MAP score history with a chart, interests, and current path.
2. **Roadmap:** milestones from now to dual credit readiness per kid, such as the math sequence (Algebra 1 by 8th or 9th grade), essay writing, PSAT/TSI readiness, and the dual credit start. Show where each kid is on the 2026 → graduation timeline.
3. **Quarterly review:** a guided check-in per kid covering what's going well, curriculum changes, notes and next-quarter focus. Keep a history of past reviews.
4. **Decision helper:** each item in "Open decisions" can open a side-by-side comparison of the options. It shows each option's effect on the kid's route: changes to the strand and year plan, how many future program switches it means, and when they'd be ready for dual credit. It also compares parent teaching time, how independent the work is, what the program emphasizes, how well it fits this kid, and cost. The first example is Joshua's writing choice, Essentials in Writing vs Hake.
5. **Curriculum and course descriptions everywhere:** tapping any subject, curriculum or course (on the home screen, a subject's detail, the route map or the year plan) opens a modal. It shows what the item is, its type (this year, planned, dual credit, open slot or open decision), a plain-language description, and quick facts like how much parent teaching it needs and its format. Descriptions live in one shared catalog, so every screen and every kid uses the same text. Dual credit items show the usual Texas course number (for example ENGL 1301) and are marked "confirm with an LSC advisor".
6. **Later:** generate the homeschool graduation plan and transcript in the format Lone Star asks for, and suggest dual credit course sequences per path, mapped to Lone Star degree plans.

## Joshua: details from Amanda (Dec 2026)
**MAP Growth, spring 2026 (4th grade, April 22, 2026)**
- Reading: RIT 222, 87th percentile, Lexile 1015L–1165L. Subscores: literary text 229, informational text 219, vocabulary 221.
- Math: RIT 225, 80th percentile, Quantile 850Q–950Q. Subscores: operations and algebraic thinking 216 (his lowest, and the one to watch on the way to Algebra 1), number and operations 233, measurement and data 222, geometry 235.

**Current curriculum (5th grade, 2026–27)**
- Math: Saxon Math 6/5
- Grammar: Fix It! Grammar, level 2
- Spelling: 5th grade spelling lists
- Writing: Building Writers (Handwriting Without Tears)
- Literature: onsite literature and writing class at the Training Center (TTC)
- History: The Good and the Beautiful, Constitution and Founding Fathers study
- Science: onsite science class at TTC, with Apologia as a resource
- Bible: More Than a Story, Old Testament (Sally Michael)
- Extras: TypingClub (15 min daily), weekly piano, Minecraft Education, 50-states geography, outdoor play and sports blocks

**Notes from Amanda**
- She works and teaches three grades, so any curriculum change should favor **independent, less teacher-intensive** work.
- He finished IEW level 1 but didn't enjoy it. He needs **more basic, systematic writing lessons**.
- Writing decision (Dec 2026): either start Essentials in Writing in January, or finish the year with Fix It! and Building Writers and then move to Hake Grammar & Writing 6 in the fall.
- TTC class list for future planning: https://ttcclasses.com/classes/ (the page footer says 2017–2018, so confirm current offerings with TTC).

## Waiting on Michael
- Hallie's and Parks's curriculum and MAP reports
- Campus choice

## Build status (Dec 2026)
- **v1 is built**: React + Vite, plain JS. Run with `npm install` then `npm run dev`. The screens are: kid picker, Joshua's home (snapshot, subjects with drill-in, open decisions, focus, views), route map, year plan, writing decision helper, and the shared info modal. Hallie and Parks show "Coming soon" for now.
- **Data:** `src/data/kids.js` (kids, routes, subjects), `src/data/decisions.js` and `src/data/catalog.js` (descriptions).
- Theme, route and the "lean this way" choice are saved in localStorage on each device. **Next:** host the app on Netlify with a small shared database (for example Supabase) so Michael and Amanda see the same data.
- A preview copy is published as a private Claude page: https://claude.ai/artifact/3g4PLKUxaTTmxYPncfVbB2. It isn't updated from this repo, so it may be out of date.

## UI rules from Michael's feedback
- **Full width**: layouts stretch edge to edge, with no max-width container. The route map scales to fill the width.
- **Clear interactivity**: everything clickable has a hover state (lift, highlight, sliding arrow), a press state, and a pointer cursor.
- **No page-transition animations.** Screens, cards, charts and strands appear instantly on navigation. The info modal's small pop-in is the only entrance motion.
- Michael prefers not to use the terminal. Explain steps simply, or do them for him.

## Repo
Private repo `matwell913/atwell-homeschool-path` on Michael's personal GitHub, like his other personal apps. His local copy is at `~/atwell-homeschool-path` on his MacBook Air.
