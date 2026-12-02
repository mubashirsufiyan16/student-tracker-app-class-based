# Student Task Tracker

A small React app for managing study tasks, with a gray background, white cards, and green accents. Every app component is a class component, and task data is saved in the browser's local storage.

## Setup

1. Install Node.js.
2. Open a terminal in the `student-tracker-app` folder.
3. Install dependencies:

   ```sh
   npm install
   ```

4. Start the development server:

   ```sh
   npm run dev
   ```

5. Open the local URL printed by Vite.

## Assignment topics

- **Class components:** `App`, `TaskForm`, `TaskFilters`, `TaskSummary`, `TaskList`, `TaskItem`, and the class returned by `withEmptyState` are class components.
- **Lifecycle methods and persistence:** `App` loads tasks and focuses the title input in `componentDidMount`, listens for Escape to clear search, saves changed task arrays in `componentDidUpdate`, and removes the listener in `componentWillUnmount`. Tasks are stored in local storage.
- **Refs:** `App` creates a ref with `React.createRef()` and passes it to the title input so it receives focus when the app opens and after a task is added.
- **Events:** The form handles submission and input changes. Task controls handle completion and deletion. Search and filter controls update together.
- **Lists and keys:** `TaskList` uses `map()` to render task items and uses each task's unique ID as its React key.
- **Render props:** `TaskSummary` counts tasks and calls its `render` prop with total, completed, and pending counts. `TaskDashboard` decides how those counts appear.
- **Higher-order component:** `withEmptyState(TaskList)` returns a class component that displays “No tasks to display” when its supplied list is empty.
- **Higher-order functions:** `map()` updates tasks, `filter()` searches and deletes tasks, and `reduce()` calculates summary counts.

## Why use task IDs as keys?

An ID stays connected to the same task when the list changes. An array index can point to a different task after adding, deleting, or reordering items, which can cause React to reuse the wrong item state.

## Higher-order function vs. higher-order component

A **higher-order function** takes a function as an input or returns a function. In this app, `map`, `filter`, and `reduce` are used to transform task data.

A **higher-order component (HOC)** takes a component and returns a new component. Here, `withEmptyState` wraps `TaskList` to add empty-list behavior.
