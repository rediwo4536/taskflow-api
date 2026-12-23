# TaskFlow API

A simple HTTP server built with Node.js as part of the Week 1 backend development assignment.

## Technologies
- Node.js
- JavaScript (ES Modules)
- Built-in HTTP module

## Project Structure

```text
taskflow-api/
├── package.json
├── README.md
├── src/
│   └── server.js
└── week1/
    └── labs/
        ├── fetch-todos.js
        └── week1-network.md
```

## Installation

```bash
npm install
```

## Running the Server

Start normally:

```bash
npm start
```

Start in development mode:

```bash
npm run dev
```

Server URL: `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome message |
| GET | `/health` | Health check |
| GET | Any other route | 404 Not Found |

## Fetch Todos

Run the fetch script:

```bash
node week1/labs/fetch-todos.js
```

This retrieves sample todo data from JSONPlaceholder.