# Mini Task #7 – Notes App

A **React-based Notes Application** that allows users to create, view, edit, and delete notes. The application uses React Hooks to manage component state and synchronizes notes with browser Local Storage to preserve data across page reloads.

## Features

- **Add Notes:** Create notes with a title and content.
- **Display Notes:** View saved notes in a card-based layout.
- **Edit Notes:** Update existing notes.
- **Delete Notes:** Remove notes with a confirmation prompt.
- **Duplicate Title Detection:** Checks for existing titles and offers the option to edit the existing note.
- **Persistent Storage:** Saves notes in browser Local Storage.
- **Dynamic UI Updates:** Automatically updates the displayed notes when state changes.

## Tech Stack

- **Frontend:** React.js
- **Language:** JavaScript (ES6+)
- **Styling:** CSS3
- **Storage:** Browser Local Storage
- **React Hooks:** `useState`, `useEffect`

## React Concepts Practiced

- **Components:** Building reusable and structured UI components.
- **useState:** Managing notes, input fields, and editing states.
- **useEffect:** Synchronizing React state with Local Storage.
- **Controlled Components:** Managing form inputs through React state.
- **Event Handling:** Handling click and input change events.
- **Conditional Rendering:** Displaying notes dynamically.
- **Array Methods:** Using `map()`, `filter()`, `find()`, and `some()` for note operations.
- **Props and Event Callbacks:** Handling note actions through event handlers.
- **Browser APIs:** Using Local Storage, `confirm()`, and `alert()`.

## How It Works

1. Users enter a note title and content.
2. React state manages the note data.
3. New notes are added to the beginning of the notes list.
4. Duplicate titles are detected before creating a new note.
5. Existing notes can be edited or deleted.
6. `useEffect` updates Local Storage whenever the notes state changes.
7. Previously saved notes are loaded when the application initializes.

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
```

### 2. Navigate to the project directory

```bash
cd notes-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Storage

The application uses **Local Storage** to persist notes in the browser. No backend or database is required.

## Author

**Zoya Khan**

- GitHub: [Zoyakhan8](https://github.com/Zoyakhan8)
- LinkedIn: [Profile](https://www.linkedin.com/in/zoya-khan-b3a902388/)
