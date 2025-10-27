# Full Stack Flutter Todo App

A complete full-stack Todo application built with Flutter (frontend) and Node.js + Express + MongoDB (backend).

## Project structure

- `Backend/` — Node.js + Express backend, MongoDB connection and REST endpoints.
  - `index.js` — server entry (starts Express app on port 3030).
  - `app.js` — Express app and router mounting.
  - `db.js` — MongoDB connection (defaults to `mongodb://localhost:27017/flutter_todo_app`).
  - `router/` — request routes (user and todo routers).
  - `controller/` — controllers that handle requests.
  - `models/` — Mongoose models (`User`, `Todo`).
  - `services/` — business logic for users and todos.

- `todo_app/` — Flutter application (frontend).
  - `lib/config.dart` — base API URL and endpoints used by the app.
  - Flutter project files (android, ios, web, windows, etc.).

## Tech stack

- Frontend: Flutter
- Backend: Node.js, Express
- Database: MongoDB (via Mongoose)
- Authentication: JSON Web Tokens (JWT)

## Quick start (Windows PowerShell)

Prerequisites:
- Node.js (v14+ recommended)
- npm
- MongoDB (running locally or accessible remotely)
- Flutter SDK (matching your development OS targets)

### Backend (Node.js + MongoDB)

1. Open a PowerShell terminal and go to the backend folder:

```powershell
cd "e:\Flutter Projects\Full Stack FLutter Todo App\Backend"
```

2. Install dependencies:

```powershell
npm install
```

3. Ensure MongoDB is running. By default this project connects to:

```
mongodb://localhost:27017/flutter_todo_app
```

If you need to use a remote or different URI, edit `db.js` or set up your own environment mechanism (currently the DB URI is hard-coded in `Backend/db.js`).

4. Start the server:

- To start normally:

```powershell
node index.js
```

- To start with automatic restarts (if you want hot reload during development and have nodemon installed globally):

```powershell
npx nodemon index.js
```

The server listens on port 3030 by default. You should see a message like:

```
Server is running on http://localhost:3030
Connected to MongoDB
```

### Frontend (Flutter)

1. Open a PowerShell terminal and go to the Flutter project root:

```powershell
cd "e:\Flutter Projects\Full Stack FLutter Todo App\todo_app"
```

2. Get packages:

```powershell
flutter pub get
```

3. Configure API URL

- The app currently uses `lib/config.dart` to define the backend URL. Open `todo_app/lib/config.dart` and set `url` to your backend host. Example for running backend locally on the same machine:

```dart
final url = 'http://localhost:3030/';
```

If you will run the Flutter app on a physical mobile device, change `localhost` to your machine's LAN IP address (example: `http://192.168.1.42:3030/`) and ensure the device can reach that IP.

4. Run the app (choose target device/emulator):

```powershell
flutter run
```

Or to run on Windows desktop if enabled:

```powershell
flutter run -d windows
```

## API reference

Base URL: http://localhost:3030/ (adjust if you changed the port or host)

All endpoints are POST requests and return JSON. The project defines the following endpoints:

- POST /register
  - Body: { "email": string, "password": string }
  - Registers a new user.

- POST /login
  - Body: { "email": string, "password": string }
  - Returns: { success: true, token: "<JWT>" }

- POST /createtodo
  - Body: { "title": string, "description": string, "userId": "<userObjectId>" }
  - Creates a Todo for the provided user.

- POST /getusertodolist
  - Body: { "userId": "<userObjectId>" }
  - Returns: { success: true, data: [ ...todos ] }

Example curl commands (replace fields as needed):

Register:

```powershell
curl -Method POST -Uri http://localhost:3030/register -Body (@{ email = 'me@example.com'; password = 'pw123' } | ConvertTo-Json) -ContentType 'application/json'
```

Login:

```powershell
curl -Method POST -Uri http://localhost:3030/login -Body (@{ email = 'me@example.com'; password = 'pw123' } | ConvertTo-Json) -ContentType 'application/json'
```

Create todo:

```powershell
curl -Method POST -Uri http://localhost:3030/createtodo -Body (@{ title = 'Buy milk'; description = '2L of milk'; userId = '<userId>' } | ConvertTo-Json) -ContentType 'application/json'
```

Get user todo list:

```powershell
curl -Method POST -Uri http://localhost:3030/getusertodolist -Body (@{ userId = '<userId>' } | ConvertTo-Json) -ContentType 'application/json'
```

Notes on authentication:
- `POST /login` returns a JWT. The project includes token generation in `Backend/services/user_service.js` but the Flutter client code should be checked to confirm if and how it sends the token on subsequent requests. If you plan to protect todo endpoints, add middleware to verify the JWT.

## Environment & configuration

- Backend port: 3030 (see `Backend/index.js`)
- MongoDB URI: `mongodb://localhost:27017/flutter_todo_app` (see `Backend/db.js`)
- Flutter API base URL: `todo_app/lib/config.dart` (change `url` to your backend's host/port)

## Troubleshooting

- MongoDB connection issues: ensure MongoDB is running and accessible on the configured URI. Use `mongo` shell or `mongosh` to confirm you can connect.
- Port conflicts: change the port in `Backend/index.js` if 3030 is in use.
- Flutter network calls failing on a real device: ensure the device and your dev machine are on the same network and the `url` uses the dev machine IP, not `localhost`.
- Missing start script: `Backend/package.json` does not include a `start` script by default, so run `node index.js` or `npx nodemon index.js` to start.

## Development notes & next steps

- Consider adding environment variable support (e.g., `.env`) for the DB URI, JWT secret, and PORT instead of hard-coded values.
- Add validation and error handling middleware in the backend for cleaner responses.
- Secure protected routes by adding JWT verification middleware.
- Add unit and integration tests for backend services and controllers.

## Credits

Author: Jathin (as listed in `Backend/package.json`).

---

If you'd like, I can:
- Add a `.env`-based configuration to the backend and update `db.js`/`index.js`.
- Add a `start` script to `Backend/package.json`.
- Add small README badges or GitHub Actions workflow for linting/tests.

