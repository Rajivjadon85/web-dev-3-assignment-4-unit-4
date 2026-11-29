# Secure Connect and Communication Platform

**Course:** Web Dev III (Unit 4 – Assignment 4)  
**Author:** Rajiv jadon  
**Roll No:** 2501010174

A backend Node.js and Express application built with custom JWT authentication, role-based access control (RBAC), a protected Notes CRUD API, `EventEmitter` logging, and real-time room-based chat using `Socket.IO`.

---

## Key Features

- **User Authentication:** Signup and login routes with `bcrypt` password hashing and JWT (`jsonwebtoken`) session handling.
- **Protected Routes & RBAC:** Express middleware that reads JWTs from either `Cookie` (`token=...`) or `Authorization: Bearer <token>` headers, with `user` and `admin` role checks.
- **Notes CRUD API:** Authenticated endpoints allowing users to create, view, update, and delete their own notes (with admin override on delete).
- **Real-Time Room Chat:** Bidirectional messaging across rooms powered by `Socket.IO`.
- **Event-Driven Logging:** Application lifecycle logging (`userRegistered`, `userLoggedIn`, `noteCreated`) using Node.js `EventEmitter`.
- **Environment Config:** Configuration handled through `.env` and `dotenv`.

---

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB (Mongoose)
- **Auth & Security:** `bcrypt`, `jsonwebtoken`, `cookie-parser`, `dotenv`
- **Real-Time:** `socket.io`

---

## Project Structure

```text
secure-connect-and-communication-platform/
├── config/
│   └── db.js
├── events/
│   └── logger.js
├── middleware/
│   └── auth.js
├── models/
│   ├── Note.js
│   └── User.js
├── routes/
│   ├── auth.js
│   └── notes.js
├── .env
├── .env.example
├── index.js
└── package.json
```

---

## Setup & Running Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure `.env`:**
   Create a `.env` file in the root folder (see `.env.example`):
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/webdev_lab4_db
   JWT_SECRET=my_local_dev_secret_123
   ```

3. **Start the server:**
   ```bash
   npm start
   ```
   Output:
   ```text
   Server running on http://localhost:5000
   ```

---

## API Endpoints

### Authentication (`/api/auth`)

| Method | Endpoint           | Access       | Description                                           |
| ------ | ------------------ | ------------ | ----------------------------------------------------- |
| `POST` | `/api/auth/signup` | Public       | Register a new user with hashed password              |
| `POST` | `/api/auth/login`  | Public       | Verify user, return JWT, and set `token` cookie       |
| `GET`  | `/api/auth/admin`  | Admin (RBAC) | Protected route accessible only to `admin` role       |

**Example Signup (`POST /api/auth/signup`):**
```json
{
  "username": "rajiv",
  "email": "rajiv@example.com",
  "password": "password123"
}
```

**Response (`201 Created`):**
```json
{
  "message": "Account created successfully",
  "id": "66a1b2c3d4e5f60718293a4b",
  "username": "rajiv",
  "email": "rajiv@example.com",
  "role": "user"
}
```

---

### Notes API (`/api/notes`)

All `/api/notes` routes require a valid JWT via `token` cookie or `Authorization: Bearer <token>` header. Requests without a token return `403` with `{"message": "No token provided"}`.

| Method   | Endpoint         | Access        | Description                                  |
| -------- | ---------------- | ------------- | -------------------------------------------- |
| `POST`   | `/api/notes`     | Authenticated | Create a new note for the logged-in user     |
| `GET`    | `/api/notes`     | Authenticated | Fetch all notes belonging to the user        |
| `PUT`    | `/api/notes/:id` | Owner         | Update a note owned by the logged-in user    |
| `DELETE` | `/api/notes/:id` | Owner / Admin | Delete a note (admins can delete any note)   |

**Example Create Note (`POST /api/notes`):**
```json
{
  "title": "Lab 4 Note",
  "content": "Testing protected notes CRUD API"
}
```

**Response (`201 Created`):**
```json
{
  "_id": "66a1b3e4f5061728394a5b6c",
  "title": "Lab 4 Note",
  "content": "Testing protected notes CRUD API",
  "owner": "66a1b2c3d4e5f60718293a4b",
  "createdAt": "2026-11-29T15:30:00.000Z",
  "updatedAt": "2026-11-29T15:30:00.000Z"
}
```

---

## Real-Time Chat (Socket.IO)

Socket.IO runs on the same server (`http://localhost:5000`).

- **`joinRoom`** *(Client → Server)* — Joins a room by name (Text), e.g. `general`
- **`chatMessage`** *(Client ↔ Server)* — Broadcasts a message to everyone in the room:
  ```json
  {
    "room": "general",
    "username": "Rajiv",
    "message": "Hello everyone!"
  }
  ```

### Testing in Postman

1. Open a **Socket.IO** request in Postman and connect to `http://localhost:5000`.
2. Under **Events**, add `chatMessage` and enable **Listen**.
3. Send `joinRoom` with Text `general`, then send `chatMessage` with the JSON payload above.

---

## Event-Driven Logging

Lifecycle events are handled in `events/logger.js` using Node.js `EventEmitter`:
- `userRegistered` — Logs new user signups.
- `userLoggedIn` — Logs successful logins.
- `noteCreated` — Logs note creation with `userId` and `title`.
