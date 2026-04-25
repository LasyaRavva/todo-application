# Full Stack Todo Application

A full stack todo application with a separate React + Vite frontend and Node.js backend. The app allows users to add tasks, view saved tasks, and delete tasks through a connected API.

## Overview

This project was built as a simple full stack assignment with:

- A modern frontend in React using Vite
- A backend API in Node.js
- Connected add and delete functionality
- Persistent todo storage using a local JSON file
- A polished, responsive UI

## Tech Stack

### Frontend

- React
- Vite
- JavaScript
- CSS

### Backend

- Node.js
- Native `http` module
- Native `fs` module for file storage

## Features

- Add a new todo task
- Delete an existing todo task
- Fetch and display all saved todos
- Responsive UI for desktop and mobile
- Backend connection status shown in the frontend
- Local data persistence in `backend/data/todos.json`

## Project Structure

```text
todo application/
├── backend/
│   ├── data/
│   │   └── todos.json
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## How the Application Works

### Frontend flow

- The React app loads and requests all todos from the backend.
- Users type a task in the input field and submit the form.
- The frontend sends a `POST` request to the backend API.
- The UI refreshes the task list after a successful add or delete action.
- Users can remove any task using the delete button beside each todo.

### Backend flow

- The backend runs on port `4000` by default.
- It exposes REST-style endpoints under `/api`.
- Todos are stored in `backend/data/todos.json`.
- On every add or delete action, the JSON file is updated.

## Installation and Setup

### Prerequisites

Make sure the following are installed on your system:

- Node.js
- npm

## Run the Backend

Open a terminal in the project root and run:

```bash
cd backend
npm install
npm start
```

The backend will run at:

```text
http://localhost:4000
```

### Backend health check

You can verify the backend with:

```text
http://localhost:4000/api/health
```

Expected response:

```json
{"ok":true}
```

## Run the Frontend

Open another terminal in the project root and run:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run at:

```text
http://localhost:5173
```

## API Endpoints

### 1. Get all todos

**Endpoint**

```http
GET /api/todos
```

**Description**

Returns all saved todo items.

**Sample response**

```json
[
  {
    "id": "c4be9dcb-4f48-4cd5-b964-7ff1b8f6e123",
    "title": "Complete assignment",
    "createdAt": "2026-04-25T06:30:00.000Z"
  }
]
```

### 2. Add a new todo

**Endpoint**

```http
POST /api/todos
```

**Request body**

```json
{
  "title": "Complete assignment"
}
```

**Description**

Creates a new todo item and stores it in the JSON file.

**Success response**

```json
{
  "id": "c4be9dcb-4f48-4cd5-b964-7ff1b8f6e123",
  "title": "Complete assignment",
  "createdAt": "2026-04-25T06:30:00.000Z"
}
```

### 3. Delete a todo

**Endpoint**

```http
DELETE /api/todos/:id
```

**Description**

Deletes the todo that matches the provided id.

**Success response**

```json
{
  "success": true
}
```

### 4. Health check

**Endpoint**

```http
GET /api/health
```

**Description**

Checks whether the backend server is running.

## Important Files

### Frontend

- [`frontend/src/App.jsx`](./frontend/src/App.jsx): Main UI and API integration
- [`frontend/src/main.jsx`](./frontend/src/main.jsx): React app entry point
- [`frontend/src/styles.css`](./frontend/src/styles.css): Complete UI styling
- [`frontend/index.html`](./frontend/index.html): Vite HTML entry file

### Backend

- [`backend/server.js`](./backend/server.js): API server and route handling
- [`backend/data/todos.json`](./backend/data/todos.json): Local todo storage
- [`backend/package.json`](./backend/package.json): Backend package configuration

## UI Notes

The UI is designed to look cleaner and more polished than a default todo app. It includes:

- A split-screen card layout
- Soft glass-style panels
- Decorative gradient background elements
- A responsive design for smaller screens
- Clear task status and backend connection feedback

## Data Storage

Todos are stored locally in:

```text
backend/data/todos.json
```

Each todo item contains:

- `id`: unique identifier
- `title`: task text
- `createdAt`: timestamp of creation

## Validation Rules

- Todo title cannot be empty
- Invalid JSON request bodies return an error
- Deleting a non-existing todo returns a `404` response

## Troubleshooting

### Port 4000 already in use

If you see an `EADDRINUSE` error while starting the backend, another process is already using port `4000`.

Use this command in PowerShell to find the process:

```powershell
netstat -ano | findstr :4000
```

Then stop it using:

```powershell
Stop-Process -Id <PID>
```

### Frontend shows backend offline

Make sure:

- The backend server is running
- The backend is available at `http://localhost:4000`
- The frontend is running from the Vite dev server

### `npm install` not working

Check that Node.js and npm are properly installed:

```bash
node -v
npm -v
```

## Submission Steps

To upload the project to GitHub:

```bash
git init
git add .
git commit -m "Initial full stack todo app"
git branch -M main
git remote add origin <your-github-repository-url>
git push -u origin main
```

After pushing, submit your GitHub repository link.

## Future Improvements

- Add edit functionality
- Add task completion status
- Add filters such as all, active, and completed
- Use a database like MongoDB or PostgreSQL instead of a JSON file
- Add authentication for multiple users
- Deploy frontend and backend online

## Author

Developed as a full stack todo application assignment using React, Vite, and Node.js.
