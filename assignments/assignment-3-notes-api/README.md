# Express Notes REST API

A fully functioning RESTful API backend engineered using Node.js and Express.js, supporting full CRUD operations on notes.

## File Structure
- `server.js`: Standard server setup containing endpoints, body parsers, custom middleware timers, and error response pipelines.
- `package.json`: NPM package metadata and command utilities.

## Setup Instructions

1. Ensure [Node.js](https://nodejs.org/) is installed on your local computer.
2. Open your command terminal and navigate to this folder:
   ```bash
   cd assignments/assignment-3-notes-api
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   npm start
   ```
   The backend REST API server will run at: **http://localhost:5000/**

## API Endpoints

- **GET `/api/notes`**: Fetch all notes from storage.
- **GET `/api/notes/:id`**: Fetch a single note object matching the numeric route parameter.
- **POST `/api/notes`**: Insert a new note. Body requires `{"title": "...", "content": "..."}`.
- **PUT `/api/notes/:id`**: Modify an existing note resource. Body requires `{"title": "...", "content": "..."}`.
- **DELETE `/api/notes/:id`**: Delete a note resource matching the route parameter.
