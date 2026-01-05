# Paris Travel Itinerary Planner (Mini-Project 2)

presentation link https://docs.google.com/presentation/d/1MahLsHr5moyzl0AvRJXTkk8QES5lrSPQEMMfhJHgmLg/edit?usp=sharing

This project is a React application that lets a small group plan and review a shared travel itinerary. It consolidates everything from Modules 5–7: React, React Router, Hooks, API-style data fetching, a UI component library (Material UI), and stateful user interactions.

The app is structured around three main screens:

- **TripBoard (`/`)** – Overview of the trip and each day’s plan
- **Day Detail (`/day/:dayId`)** – Focused view of a single day, with an interactive checklist
- **Edit Trip (`/edit`)** – Simple “admin” view to edit the trip title and notes

---

## Features

### Trip Board (Home)

- Loads trip metadata and day-by-day plans from `trip-data.json`.
- Displays:
  - Trip title (which updates based on user edits)
  - Subtitle and basic travel info (flight number, arrival, departure)
  - A 2-column grid of “day cards” (image + short list of events).
- Each card links to a **Day Detail** route using React Router:
  - `/day/1`, `/day/2`, `/day/3`, etc.
- A **Material UI “Edit Trip” button** links to `/edit`.

### Day Detail

- Uses `useParams()` to read the `:dayId` from the URL and load the correct day.
- Fetches `trip-data.json` with `useEffect` and shows:
  - Trip title
  - Day label & location (e.g. “Day 3 — Paris”)
  - Large hero image for that location
  - A list of events for that day
- Converts the day’s events into local `events` state with an added `done` flag.
- Renders the plan as a **checklist**:
  - Each event has a checkbox
  - Clicking a checkbox toggles `done`
  - Completed items appear gray and crossed out

This turns the itinerary into a small, day-level to-do list.

### Edit Trip

- Built with **Material UI** components:
  - `Container`, `Typography`, `TextField`, `Button`, `Snackbar`, `Alert`
- Controlled form fields using `useState`:
  - Trip title
  - Trip notes (multiline)
- On **Save**:
  - Trip title and notes are saved to `localStorage` under `"trip-info"`.
  - A success Snackbar appears (“Trip details saved!”).
- On page load, `useEffect` reads from `localStorage`:
  - Pre-fills the form with any existing title/notes.
- The **TripBoard** also reads from `localStorage`, so:
  - The main trip heading updates to the saved title.
  - The saved notes appear under the title as a shared group note.

---

## React Concepts Used

- **Functional Components** only
- **React Router**:
  - `BrowserRouter`, `Routes`, `Route`
  - Dynamic route params via `useParams()` for `/day/:dayId`
- **Hooks**:
  - `useState` for component state (trip data, days, events, form fields, loading, errors, and success flags)
  - `useEffect` for:
    - Fetching `trip-data.json`
    - Loading persisted trip info from `localStorage`
- **State & Data Flow**:
  - Trip and day data fetched once, then passed/rendered in appropriate components.
  - Events array cloned into local state so the checklist can be mutated without changing the source JSON.

---

## UI / Styling

- **Material UI (MUI)**:
  - Theme + `CssBaseline` wrapped in `ThemeProvider` (dark mode palette).
  - `Container` and `Typography` for layout and text on the Edit page.
  - `TextField` for controlled form inputs.
  - `Button` for actions (e.g. “Save Changes”, “Edit Trip”).
  - `Snackbar` and `Alert` for user feedback after saving.
- **Custom CSS / inline styles**:
  - Simple layout and spacing on the TripBoard grid and Day Detail view.
  - Responsive card grid for days.

---

## Data Source

The app currently uses a JSON file to simulate an API:

- `public/trip-data.json` contains:
  - `trip`: basic trip metadata
  - `days`: array of day entries, each with:
    - `id`, `label`, `location`, `imageUrl`
    - `events`: array of `{ time, title }`

In a future version this could be replaced with a real backend/API, but the React code is already structured to fetch and consume data as if it were an external API.

---

## Design & Planning

- Trip structure and feature set were based on a real family trip to Paris:
  - Shared notes, calendars, tickets, and maps were combined into a single interface.
- **Component planning**:
  - `App` handles routing.
  - `TripBoard` shows an overview and navigation to each day.
  - `DayDetail` handles a focused daily view and interactive checklist.
  - `EditTrip` focuses on simple “admin” editing of high-level trip info.
- Wireframing:
  - A simple layout was planned first (title + card grid + detail page),
    then refined into the current three-page structure.

---

## How to Run the Project

Clone the repo:

   ```bash
   git clone <your-repo-url>
   cd travel-itinerary
