# Tic-Tac-Toe

N×N Tic-Tac-Toe for two players on the same device, with configurable board size, persistent game stats, and draw tracking.

## Features

- Player name entry before the game starts
- Board size selector (3–15)
- Real-time turn indicator showing the current player's name and symbol
- Win and draw detection with a result banner
- New game button after each result
- Stats table showing Wins / Losses / Draws per player, sorted by wins
- Stats persist across sessions via the backend database

## Architecture

### Move and win detection run entirely in the client

Both players share one screen — there are no network opponents and no possibility of cheating, so server-side move validation would add network round-trips with no benefit. All game logic stays local.

Win detection uses O(1) counter arrays (one per row, column, main diagonal, and anti-diagonal) rather than scanning the full board after each move. When a counter reaches `boardSize`, a winner is found immediately.

Only the final result (win or draw) is posted to the backend. The backend is purely a stats store.

### Backend

Express + [sql.js](https://github.com/sql-js/sql.js) (SQLite compiled to WebAssembly). sql.js is pure JavaScript — no native compilation or system libraries required, so the server installs and runs with just `npm install`.

The database persists to `server/game.db` and is loaded into memory on startup.

#### Schema

```sql
CREATE TABLE players (
  id   INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE games (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  winner_id  INTEGER NOT NULL REFERENCES players(id),
  loser_id   INTEGER NOT NULL REFERENCES players(id),
  is_draw    INTEGER NOT NULL DEFAULT 0,
  board_size INTEGER NOT NULL
);
```

For draws, `winner_id` holds player1 and `loser_id` holds player2; the `is_draw` flag distinguishes them in queries. This keeps the schema simple while correctly attributing draws to both participants.

### API

| Method | Path     | Body / Response |
|--------|----------|-----------------|
| POST   | `/game`  | `{ player1, player2, boardSize, isDraw }` → `{ ok: true }` |
| GET    | `/stats` | `[{ name, wins, losses, draws }]` sorted by wins desc |

## Tech stack

| Layer    | Technology |
|----------|------------|
| Frontend | React 18, TypeScript, styled-components |
| Backend  | Node.js, Express, sql.js |
| HTTP     | axios |
| Tests    | Jest, ts-jest, React Testing Library, Supertest |

## Running locally

```bash
# Frontend — http://localhost:3000
cd client
npm install
npm start

# Backend — http://localhost:3001
cd server
npm install
npm start
```

The client fetches stats from the server on load and after each game. The backend is optional — the game works without it; stats simply won't appear.

## Tests

```bash
cd client && npm test   # 25 tests across game logic, status text, Board, Stats
cd server && npm test   # 9 tests across POST /game and GET /stats
```

Server tests use an in-memory sql.js database (no file I/O) and reset between each test case.
