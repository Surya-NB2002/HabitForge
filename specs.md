````markdown
# Product & Technical Specification: "HabitForge" - React + TS + Redux Habit Tracker

## 1. Project Overview & Objectives

**Goal**: Build a production-grade, highly aesthetic, and responsive Habit Tracker web application. This document serves as the absolute source of truth for AI-driven agentic development. The application must feature robust state management, persistent local storage, and a data-rich dashboard for habit visualization.

**Target Environment**:

- React 18+ (Vite)
- Strict TypeScript
- Browser environment (fully responsive desktop/mobile)
- Cross-platform compatible development scripts (seamless across macOS and Windows environments).

## 2. Technology Stack & Dependencies

The agent is authorized to install the following dependencies:

- **Core**: `react`, `react-dom`
- **Typing**: `typescript`, `@types/react`, `@types/react-dom`
- **State Management**: `@reduxjs/toolkit`, `react-redux`
- **Styling**: `tailwindcss`, `postcss`, `autoprefixer`, `tailwind-merge`, `clsx`
- **UI Components & Animations**: `framer-motion` (for micro-interactions and route transitions), `lucide-react` (for iconography)
- **Data Visualization**: `recharts` (for dashboard analytics)
- **Routing**: `react-router-dom` (v6)
- **Date Handling**: `date-fns` (lightweight date manipulation)
- **Utilities**: `uuid` (for unique ID generation)

## 3. Architecture & Directory Structure

Adhere strictly to a feature-based architecture pattern. Create the following structure in `src/`:

```text
src/
├── app/
│   ├── store.ts          # Redux store configuration
│   └── rootReducer.ts    # Combined reducers
├── components/
│   ├── ui/               # Reusable atomic UI (Buttons, Cards, Inputs)
│   └── layout/           # AppLayout, Sidebar, Topbar
├── features/
│   ├── habits/
│   │   ├── habitsSlice.ts
│   │   ├── HabitList.tsx
│   │   ├── HabitCard.tsx
│   │   └── HabitForm.tsx
│   ├── dashboard/
│   │   ├── Dashboard.tsx
│   │   ├── WeeklyChart.tsx
│   │   └── StreakStats.tsx
│   └── settings/
│       └── themeSlice.ts
├── hooks/
│   ├── store.ts          # Typed useAppDispatch, useAppSelector
│   └── useHabitStats.ts  # Custom hook for calculating streaks/completion
├── styles/
│   └── index.css         # Tailwind directives & CSS variables
├── types/
│   └── index.ts          # Global interfaces
└── utils/
    ├── storage.ts        # LocalStorage wrapper
    └── dateUtils.ts      # Helper functions for date-fns
```
````

## 4. State Management (Redux Architecture)

### 4.1 Schema Definition

Define the exact following types in `src/types/index.ts`:

```typescript
export type Frequency = "daily" | "weekly" | "custom";
export type Theme = "light" | "dark";
export type HabitCategory =
  | "health"
  | "fitness"
  | "productivity"
  | "mindfulness"
  | "learning"
  | "finance"
  | "personal";

export interface Habit {
  id: string;
  title: string;
  description?: string;
  frequency: Frequency;
  targetDays: number[]; // 0-6 for Sun-Sat
  category: HabitCategory;
  createdAt: string; // ISO string
  completedDates: string[]; // Array of ISO date strings (YYYY-MM-DD)
}

export interface HabitsState {
  items: Habit[];
  status: "idle" | "loading" | "failed";
}
```

### 4.2 LocalStorage Persistence Middleware

Do NOT use `redux-persist` as it can introduce unnecessary bloat for this POC. Implement a custom middleware in `app/store.ts`:

1. Subscribe to store changes.
2. Debounce the save operation to `localStorage` (e.g., 500ms) to prevent performance bottlenecks on rapid toggles.
3. On app initialization, pre-load the state from `localStorage` into the Redux `preloadedState` parameter.

## 5. Functional Requirements

### 5.1 Habit Management (CRUD)

- **Create**: Modal/Drawer containing a form to set Title, Description, Category (e.g., health, fitness, productivity, mindfulness, learning, finance, personal), and Frequency.
- **Read**: List view of habits for the _current day_. Each habit must display an icon that correlates to its selected category.
- **Update**: Edit existing habit configurations.
- **Delete**: Remove habit and all associated completion history with a confirmation prompt.
- **Action**: A satisfying, animated toggle (checkbox or fillable icon) to mark a habit as complete for a specific date.

### 5.2 Dashboard & Visualization (The "Unique Feature")

Navigate to a dedicated `/dashboard` route.

- **Current & Longest Streak**: Calculate continuously completed days.
- **Completion Rate Gauge**: Radial progress bar showing overall success rate for the week/month.
- **Activity Heatmap or Bar Chart**: Use `recharts` to render a BarChart displaying habits completed per day over the last 7/30 days.

## 6. Design System & Theming

### 6.1 Tailwind Configuration & CSS Variables

Use CSS variables mapped to Tailwind utility classes to allow for dynamic theming.
Modify `tailwind.config.js` to include:

- `colors: { primary: 'var(--color-primary)', background: 'var(--color-background)', surface: 'var(--color-surface)', border: 'var(--color-border)', text: 'var(--color-text)' }`

### 6.2 Theme Specifications

Implement a theme toggle supporting two distinct themes:

1. **Minimal Light**: High whitespace, soft shadows (e.g., `shadow-sm`), `#FFFFFF` surface, `#F3F4F6` background, slate typography.
2. **Midnight Dark**: `#0F172A` background, `#1E293B` surface, subtle borders, stark white typography.

### 6.3 Typography & Animation

- **Font**: Inter or system-ui.
- **Animations**: Use `framer-motion` for:
  - List re-ordering (`layout` prop).
  - Habit completion (a quick scale up/down "pop" effect).
  - Page transitions between Home and Dashboard (fade-in/slide-up).

### 6.4 Branding & Navigation Polish

- Header must display an app logo mark before the `HabitForge` title.
- Sidebar navigation must include icons for each route (`Today`, `All Habits`, `Dashboard`).
- Desktop sidebar must support a collapse/expand toggle.
- Mobile bottom navigation must be icon-based and touch-friendly.
- Active navigation items must have clear visual emphasis.

## 7. Agentic Execution Steps (Directives for Cursor)

**Agent, follow these steps strictly in order:**

1.  **Initialization**:
    - Scaffold the Vite + React + TS project if not already done.
    - Install all dependencies listed in Section 2.
    - Initialize Tailwind CSS (`npx tailwindcss init -p`) and configure `content` paths.
2.  **Base Architecture**:
    - Create the directory structure from Section 3.
    - Set up the global `index.css` with CSS variables for the themes defined in 6.2.
3.  **State Management & Persistence**:
    - Implement `src/types/index.ts`.
    - Create `habitsSlice.ts` with reducers: `addHabit`, `removeHabit`, `updateHabit`, `toggleHabitCompletion`.
    - Configure `app/store.ts` with the custom `localStorage` sync logic.
4.  **UI Primitives & Layout**:
    - Build atomic components in `src/components/ui/` (Button, Input, Card, Modal).
    - Build `AppLayout` with a responsive sidebar/bottom navigation containing links to "Today", "All Habits", and "Dashboard".
    - Implement the Theme Switcher in the top navigation.
5.  **Core Features Development**:
    - Build `HabitForm` for creation/editing.
    - Build `HabitList` and `HabitCard` to display today's tasks. Ensure the completion toggle triggers a `framer-motion` animation.
6.  **Analytics & Dashboard**:
    - Implement the complex logic in `useHabitStats.ts` to calculate streaks and completion rates.
    - Build the `Dashboard` component using `recharts` to render the weekly completion bar chart and KPI cards for streaks.
7.  **Refinement & QA**:
    - Ensure all typescript interfaces are strictly adhered to.
    - Verify that no data is lost on page reload.
    - Verify responsiveness (use `md:` and `lg:` tailwind prefixes).

## 8. Non-Functional Requirements

- **Performance**: Avoid unnecessary re-renders. Use `React.memo` or `useMemo` for heavy chart data calculations in the Dashboard.
- **Accessibility (a11y)**: Ensure all interactive elements have `aria-label`s, especially icon-only buttons. Use semantic HTML (`<main>`, `<nav>`, `<section>`).
- **Clean Code**: No console logs, no unused imports. Abstract complex logic out of components and into utility files or custom hooks.

```

```
