# Morning Tasks for Ariel and Ori

A morning routine checklist for two children, each with their own list and progress. Each morning the child sees an illustrated list of tasks, taps each one as it is done, watches a progress bar fill up, and gets confetti and a short melody when everything is finished.

The interface is in Hebrew and laid out right to left. It works on desktop, phone and tablet, and all data stays in the browser on the device.

## Features

- **A list per child.** A switch that stays at the top of the screen moves between Ariel and Ori. Each has their own tasks and progress, and the last choice is remembered. Switching scrolls to that child's next task.
- **Eight illustrated tasks**, each with a hand-drawn SVG illustration (no emoji or image assets), for a child who can't read yet.
- **Tap to toggle.** Tapping a card marks it done; tapping again undoes it. Tasks can be done in any order, and the first unfinished task is highlighted as "next".
- **Progress bar** that fills right to left, with one dot per task and a live text label for screen readers.
- **Celebration.** Finishing the last task triggers confetti and a short original melody, shows a "well done" banner at the end of the list, and scrolls to the bottom of the page.
- **Sound feedback.** A short chime when a task is checked and a softer tone when it is unchecked, generated with the Web Audio API.
- **Daily reset.** Progress survives refreshes and closing the browser, and a fresh list starts at local midnight.
- **Local only.** Nothing is sent to a server, and devices do not sync.

## Tech stack

| Area | Choice |
| --- | --- |
| UI | React 19, TypeScript |
| Build | Vite 8 |
| Tests | Vitest 5, Testing Library, jsdom, V8 coverage |
| Styling | Plain CSS with custom properties (no CSS framework) |
| Runtime dependencies | `react`, `react-dom` only |

## Getting started

Requires Node.js 22 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload |
| `npm run build` | Type-check and build the production bundle into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm test` | Run the test suite once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run coverage` | Run tests with a coverage report; fails below 95% |
| `npm run typecheck` | Type-check without building |

## Architecture

The app is a single-page client-only React app with no backend and no router. All logic lives in a few small, framework-independent modules under `src/lib`, which the React components compose.

```mermaid
flowchart TD
    main[main.tsx] --> App
    App --> children[lib/children]
    App --> storage
    App --> ChildSwitch
    App --> Checklist
    Checklist --> useDailyTasks
    Checklist --> sound[lib/sound]
    Checklist --> Greeting
    Checklist --> ProgressBar
    Checklist --> TaskCard
    Checklist --> DoneBanner
    Checklist --> Confetti
    TaskCard --> art[illustrations]
    useDailyTasks --> storage[lib/storage]
    useDailyTasks --> date[lib/date]
    storage --> ls[(localStorage)]
    sound --> wa[Web Audio API]
```

### Project structure

```
src/
├── main.tsx                  Entry point: mounts <App /> in StrictMode
├── App.tsx                   Selected child and page composition
├── styles.css                Design tokens, layout, animations
├── components/
│   ├── ChildSwitch.tsx       Switch between the children
│   ├── Checklist.tsx         One child's list, celebration logic, sound triggers
│   ├── Greeting.tsx          Personal greeting and today's date in Hebrew
│   ├── ProgressBar.tsx       Accessible progress bar (role="progressbar")
│   ├── TaskCard.tsx          One task: illustration, title, done state
│   ├── DoneBanner.tsx        "Well done" banner shown when all tasks are done
│   └── Confetti.tsx          CSS-animated confetti overlay
├── illustrations/
│   ├── TaskIllustrations.tsx One SVG component per task, mapped by task id
│   └── Icons.tsx             Sun, star and check icons
└── lib/
    ├── children.ts           The children and their task lists
    ├── tasks.ts              Each child's tasks (single source of truth)
    ├── useDailyTasks.ts      State hook: toggling, persistence, midnight reset
    ├── storage.ts            Validated localStorage read/write
    ├── date.ts               Local day key and Hebrew date formatting
    └── sound.ts              Web Audio chimes and the finish melody
```

### State and daily reset

All task state is owned by the `useDailyTasks` hook. It holds `{ day, done }`, where `day` is a local-time key (`YYYY-MM-DD`) and `done` is the list of completed task ids, always kept in task order.

`App` renders `Checklist` with the child's id as its `key`, so switching starts a fresh checklist that loads that child's own progress.

- **Initial load:** the hook reads storage for today's key. Data saved under any other day is ignored, so each day starts empty.
- **Persistence:** every state change is written back to storage.
- **Rollover while open:** a tablet can stay open overnight, so the hook checks the date every 30 seconds and also on `visibilitychange` and `focus`, since browsers often pause timers in background tabs.
- **Tap right after midnight:** `toggle` recomputes the day key itself, so a tap that lands before the next periodic check still starts the new day instead of adding to yesterday's list.
- **Testability:** the hook takes an optional `getNow` clock, which lets the tests simulate midnight without mocking `Date` globally.

### Persistence format

One `localStorage` key per child, `ariel-morning-tasks-v1` and `ori-morning-tasks-v1`:

```json
{ "date": "2026-11-29", "done": ["wake", "toilet"] }
```

The last selected child is saved under `morning-tasks-selected-child`.

`storage.ts` validates the shape on read, drops unknown task ids, and catches every storage error (private browsing, blocked storage, quota). If storage is unavailable, the app keeps working in memory. The `v1` suffix leaves room for a future schema change without reading old data incorrectly.

### Celebration

`Checklist` remembers whether all tasks were done on the previous render. Confetti and the melody start only on the transition from "not all done" to "all done", so reopening the app after finishing shows the banner without replaying the celebration. The confetti unmounts after 7 seconds; unchecking a task removes the banner and confetti immediately.

Confetti is made of plain DOM elements animated with CSS keyframes rather than a canvas, which keeps it dependency-free and testable in jsdom.

### Sound

`sound.ts` lazily creates a single `AudioContext` (falling back to `webkitAudioContext` for older Safari) and synthesizes short notes with oscillators and gain envelopes. There are no audio files. Sounds are only triggered from tap handlers, which satisfies browser autoplay rules, and a suspended context is resumed on demand, as iOS requires. If Web Audio is unavailable, the functions do nothing and return `false`.

Note: on iPhone and iPad, Web Audio is muted while the device's silent switch is on.

### Illustrations

Every illustration is an inline SVG React component with a shared `120×120` frame and a soft colored background circle. They are marked `aria-hidden`, because each card's text title already provides the accessible name. `TASK_ART` maps each `TaskId` to its component, so TypeScript reports an error if a task is added without an illustration.

## Accessibility and responsive design

- The document is set to `lang="he"` and `dir="rtl"`. Layout uses logical properties (`inset-inline-start`/`end`), so the design follows the text direction.
- Each task is a native `<button>` with `aria-pressed`, and the highlighted task is linked to a visually hidden "next task" hint through `aria-describedby`.
- The progress label is an `aria-live="polite"` region, and the done banner uses `role="status"`.
- Keyboard focus shows a clear `:focus-visible` outline.
- Touch targets are large, and `touch-action: manipulation` removes the double-tap zoom delay.
- `prefers-reduced-motion` disables animations and confetti.
- The task grid uses `auto-fill` with `minmax`: two columns on phones, three on tablets, and four on desktop. Safe-area insets are respected on notched devices.

## Testing

Tests sit next to the code they cover (`*.test.ts(x)`) and run in jsdom.

- **Unit tests** cover storage validation and corrupt data, date formatting, the hook's midnight rollover (fake timers plus an injected clock), and the audio engine (with a fake `AudioContext`).
- **Integration tests** render the full `App` and check toggling, the "next" highlight, persistence across remounts, the daily reset, and the celebration lifecycle.

The coverage thresholds in `vite.config.ts` are 95% for lines, branches, functions and statements, so `npm run coverage` fails if coverage drops below that. The current suite covers 100%.

## Customizing the tasks

1. Edit the child's list in `src/lib/tasks.ts` (`ARIEL_TASKS` or `ORI_TASKS`), and add any new id to the `TaskId` union.
2. Add an illustration component in `src/illustrations/TaskIllustrations.tsx` and register it in `TASK_ART` (TypeScript will flag a missing entry).
3. Update `src/lib/tasks.test.ts` with the new list.

To add a child, add an entry to `CHILDREN` in `src/lib/children.ts` and its id to `ChildId`.

## Deployment

The build output is a static site in `dist/`. Vercel detects Vite automatically (build command `npm run build`, output directory `dist`), so no extra configuration is needed. Any static host will also work.
