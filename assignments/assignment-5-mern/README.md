# Full-Stack MERN Application

An integrated Full-Stack MERN (MongoDB, Express, React, Node.js) CRUD Application utilizing token authentication.

## Architecture

- **`backend/`**: Express.js server providing JWT registration/login authentication, token headers parsing, and secure CRUD operations.
- **`frontend/`**: Vite + React client containing login forms, dashboard view states, and authenticated request hooks.

## How to Setup & Run locally

### Step 1: Install Dependencies
Open your terminal and navigate to the project directory, then run the installer script:
```bash
cd assignments/assignment-5-mern
npm run install-all
```
This script runs package installers recursively for root, backend, and frontend environments.

### Step 2: Start Backend Server
In one terminal window, run:
```bash
npm run dev-backend
```
The Express API will spin up on: **http://localhost:5000**

### Step 3: Start Frontend Client
In a second terminal window, run:
```bash
npm run dev-frontend
```
The React development server will start on: **http://localhost:5173** (or the next available port). Open this address in your web browser.
- Try registering a user, or log in using the mock credentials:
  - **Username**: `admin`
  - **Password**: `password123`
