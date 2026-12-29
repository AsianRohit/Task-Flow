# TaskFlow — Your Personal Productivity Hub

<p align="center">
  <strong>A modern, responsive task manager built with HTML, CSS, and vanilla JavaScript.</strong>
  <br />
  Organize your day, prioritize what matters, track your progress, and keep your tasks saved in your browser.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-Structure-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-Styling-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Storage-LocalStorage-8B5CF6?style=for-the-badge" alt="LocalStorage" />
  <img src="https://img.shields.io/badge/Responsive-Yes-16A34A?style=for-the-badge" alt="Responsive" />
</p>

---

## Table of Contents

- [Overview](#overview)
- [Live Preview](#live-preview)
- [Screenshots](#screenshots)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [How It Works](#how-it-works)
- [Task Data Structure](#task-data-structure)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Usage Guide](#usage-guide)
- [Core JavaScript Concepts](#core-javascript-concepts)
- [Data Storage and Privacy](#data-storage-and-privacy)
- [Current Scope](#current-scope)
- [Future Improvements](#future-improvements)
- [Author](#author)

---

## Overview

**TaskFlow** is a browser-based productivity application designed to
make everyday task management simple and visually engaging.

Users can create tasks, assign priorities, mark tasks as completed, edit
or delete them, and quickly find specific items using search and status
filters. A statistics dashboard provides an at-a-glance view of overall
progress.

The application uses **vanilla JavaScript** for its functionality and
the browser's **LocalStorage API** to retain tasks between page
refreshes. It does not require a backend, database server, framework, or
package installation.

The interface features a dark dashboard, vibrant gradient statistic
cards, priority indicators, a progress bar, and a responsive layout for
smaller screens.

## Live Preview

To run the application locally, follow the [Getting
Started](#getting-started) instructions.

> Add your deployed application URL here when you publish it (for
> example, with GitHub Pages).

**Live Demo:** `Coming soon`

---

## Screenshots

### 1. Dashboard

The main dashboard brings together the welcome section, task statistics,
completion progress, and task-management controls.

![TaskFlow dashboard](screenshots/01-dashboard.jpeg)

### 2. Task List and Priorities

View tasks in one place, with clear priority labels and controls for
editing or deleting individual tasks.

![Task list with
priorities](screenshots/02-task-list-and-priorities.png)

### 3. Completed Tasks

The completed filter displays finished tasks, making it easy to review
what has been accomplished.

![Completed tasks](screenshots/03-completed-tasks.png)

### 4. Edit Task

Update an existing task name without creating a duplicate task.

![Edit task prompt](screenshots/04-edit-task.png)

### 5. Responsive Mobile Layout

The layout adapts to narrower screens so the dashboard and task controls
remain usable on mobile-sized viewports.

![Responsive mobile view](screenshots/05-responsive-mobile-view.png)

---

## Features

| Feature                        | Description                                                  |
| ------------------------------ | ------------------------------------------------------------ |
| **Create tasks**         | Add a task with a title and selected priority.               |
| **Edit tasks**           | Update the title of an existing task.                        |
| **Delete tasks**         | Remove a task after a confirmation prompt.                   |
| **Complete / undo**      | Mark a task as completed or return it to pending.            |
| **Priority levels**      | Organize tasks as High, Medium, or Low priority.             |
| **Live search**          | Search tasks by title as you type.                           |
| **Status filters**       | Display All, Pending, or Completed tasks.                    |
| **Statistics dashboard** | View total, completed, and pending task counts.              |
| **Progress tracking**    | See the completion percentage and visual progress bar.       |
| **Clear completed**      | Remove all completed tasks after confirmation.               |
| **Persistent storage**   | Keep tasks saved in the browser using LocalStorage.          |
| **Responsive interface** | Use the application on desktop and smaller screens.          |
| **Input validation**     | Prevent empty task names and enforce the title length limit. |

---

## Tech Stack

| Technology                  | Purpose                                                                        |
| --------------------------- | ------------------------------------------------------------------------------ |
| **HTML5**             | Application structure and semantic page elements.                              |
| **CSS3**              | Layout, responsive styling, gradients, animations, and visual design.          |
| **JavaScript (ES6+)** | Task operations, event handling, rendering, search, filtering, and statistics. |
| **DOM API**           | Read and update page elements dynamically.                                     |
| **LocalStorage API**  | Persist task data in the browser.                                              |
| **JSON**              | Convert task data to and from strings for storage.                             |

**No frontend framework or external JavaScript library is required.**

---

## How It Works

TaskFlow follows a simple client-side workflow:

1. **Initialize the application:** JavaScript selects the required HTML
   elements and attempts to load previously saved tasks from
   LocalStorage.
2. **Create or update task data:** User actions modify the in-memory
   `tasks` array.
3. **Save changes:** The application serializes the array with
   `JSON.stringify()` and stores it using `localStorage.setItem()`.
4. **Render the interface:** `renderTasks()` filters the task array
   according to the current search text and selected status filter,
   then generates the visible task elements.
5. **Update statistics:** The dashboard calculates totals and
   completion percentage from the complete task array, not just the
   currently visible filtered tasks.
6. **Restore saved data:** On the next page load,
   `localStorage.getItem()` retrieves the saved string and
   `JSON.parse()` converts it back into JavaScript data.

### Application Flow

```text
        User Interaction
               |
               v
      Add / Edit / Delete /
       Complete / Search
               |
               v
        JavaScript Logic
               |
         +-----+------+
         |            |
         v            v
    Tasks Array   Statistics
         |
         v
     LocalStorage
         |
         v
    renderTasks()
         |
         v
      Updated UI
```

---

## Task Data Structure

Each task is represented as a JavaScript object:

```javascript
{
    id: "unique-task-id",
    title: "Complete JavaScript practice",
    priority: "high",
    completed: false
}
```

| Property      | Type    | Purpose                                                   |
| ------------- | ------- | --------------------------------------------------------- |
| `id`        | String  | Unique identifier generated with `crypto.randomUUID()`. |
| `title`     | String  | The task name entered by the user.                        |
| `priority`  | String  | Task priority: `high`, `medium`, or `low`.          |
| `completed` | Boolean | Indicates whether the task is completed.                  |

All task objects are stored together in the `tasks` array.

---

## Project Structure

```text
TaskFlow/
│
├── index.html
│   └── Application structure and UI elements
│
├── style.css
│   └── Theme, layout, components, and responsive styles
│
├── script.js
│   └── Task operations, application logic, and LocalStorage
│
└── screenshots/
    ├── 01-dashboard.jpeg
    ├── 02-task-list-and-priorities.png
    ├── 03-completed-tasks.png
    ├── 04-edit-task.png
    └── 05-responsive-mobile-view.png
```

---

## Getting Started

### Prerequisites

You only need:

- A modern web browser (Chrome, Edge, Firefox, or Safari).
- A code editor such as Visual Studio Code.
- Visual Studio Code's **Live Server** extension (recommended for local
  development).

There is no Node.js installation, build process, or dependency
installation required.

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/TaskFlow.git
```

Replace `YOUR-USERNAME` with your GitHub username and use your actual
repository name.

### 2. Open the project

```bash
cd TaskFlow
```

Open the folder in Visual Studio Code:

```bash
code .
```

### 3. Run the application

**Option A — Live Server (recommended)**

1. Open `index.html` in Visual Studio Code.
2. Right-click inside the editor.
3. Select **Open with Live Server**.
4. The application will open in your browser.

**Option B — Open directly**

You can also open the `index.html` file directly in a modern browser.
LocalStorage works for the same browser origin/file context, but using
Live Server provides a more consistent development experience.

---

## Usage Guide

1. **Add a task:** Enter a task name, choose a priority, and click
   **Add Task**.
2. **Complete a task:** Select the checkbox beside a task. Select it
   again to undo completion.
3. **Edit a task:** Click **Edit**, enter the updated title in the
   prompt, and confirm.
4. **Delete a task:** Click **Delete** and confirm the action.
5. **Search:** Type part of a task title into the search field.
6. **Filter:** Select **All Tasks**, **Pending**, or **Completed**.
7. **Track progress:** Review the statistics and progress bar at the
   top of the dashboard.
8. **Clear completed tasks:** Click **Clear completed tasks** and
   confirm to remove all finished tasks.

---

## Core JavaScript Concepts

TaskFlow is also a practical project for learning and demonstrating core
JavaScript concepts.

| Concept                 | Where it is used                                                                    |
| ----------------------- | ----------------------------------------------------------------------------------- |
| Variables and constants | Store DOM references, application state, and task data.                             |
| Arrays and objects      | Represent and manage the task collection.                                           |
| Functions               | Separate operations such as adding, editing, deleting, and rendering.               |
| DOM manipulation        | Update task cards, counters, and progress indicators.                               |
| Event listeners         | Respond to form submissions, clicks, input, and checkbox changes.                   |
| Event delegation        | Handle actions on dynamically rendered task elements.                               |
| Array methods           | Use `push()`, `find()`, `filter()`, `map()`, and `join()`.                |
| Template literals       | Generate task-card markup.                                                          |
| Conditional logic       | Apply filters, validate input, and display empty states.                            |
| JSON                    | Serialize and parse task data.                                                      |
| LocalStorage            | Persist data across page refreshes.                                                 |
| `try...catch`         | Handle errors while loading or saving stored data.                                  |
| Date API                | Display the current date.                                                           |
| String methods          | Use `trim()`, `toLowerCase()`, and `includes()` for input cleanup and search. |

---

## Data Storage and Privacy

TaskFlow stores task information in the browser's **LocalStorage** under
the key `tasks`.

- Data remains available after a page refresh in the same browser and
  origin.
- Data is stored locally; this project does not send tasks to a remote
  server.
- Clearing browser site data or LocalStorage can remove saved tasks.
- LocalStorage is browser-specific and does not automatically
  synchronize tasks between devices or browsers.
- This project does not currently include user accounts, cloud backup,
  or multi-user collaboration.

---

## Current Scope

TaskFlow is a **frontend-only application**. It demonstrates client-side
task management and browser-based persistence.

It currently does not provide:

- A backend API or server-side database.
- User registration or authentication.
- Cross-device synchronization.
- Shared task lists or collaboration.
- Due-date reminders or notifications.

These are possible directions for future development, not features of
the current version.

---

## Future Improvements

Potential enhancements for a future version include:

- [ ] Add task due dates and calendar views.
- [ ] Add sorting by priority and creation date.
- [ ] Replace browser prompts with custom edit dialogs.
- [ ] Add drag-and-drop task ordering.
- [ ] Add dark/light theme switching.
- [ ] Add export and import functionality for task backups.
- [ ] Add a backend API and database for cross-device synchronization.
- [ ] Add user authentication and personal task workspaces.

---

## Author

**Rohit Pandurang Shinde**

- GitHub: [github.com/AsianRohit](https://github.com/AsianRohit)[
  ](https://github.com/YOUR-USERNAME)

---

<p align="center">
  <strong>TaskFlow — Plan better. Focus deeper. Get things done.</strong>
  <br />
  If you find this project useful, consider giving the repository a ⭐ on GitHub.
</p>
