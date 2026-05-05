import initSqlJs, { Database, SqlValue } from 'sql.js'
import { readFileSync, writeFileSync, existsSync } from 'fs'
import { join } from 'path'

const DB_PATH = join(__dirname, '../../game.db')

export let db!: Database

export const save = () => {
  if (process.env.NODE_ENV !== 'test') writeFileSync(DB_PATH, db.export())
}

export const run = (sql: string, params: (string | number)[] = []) => {
  db.run(sql, params)
  save()
}

export const get = (sql: string, params: (string | number)[] = []): Record<string, SqlValue> | null => {
  const stmt = db.prepare(sql)
  stmt.bind(params)
  const row = stmt.step() ? stmt.getAsObject() : null
  stmt.free()
  return row
}

export const all = (sql: string): Record<string, SqlValue>[] => {
  const stmt = db.prepare(sql)
  const rows: Record<string, SqlValue>[] = []
  while (stmt.step()) rows.push(stmt.getAsObject())
  stmt.free()
  return rows
}

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS players (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    name       TEXT    UNIQUE NOT NULL,
    created_at TEXT    NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS games (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    winner_id  INTEGER NOT NULL REFERENCES players(id),
    loser_id   INTEGER NOT NULL REFERENCES players(id),
    is_draw    INTEGER NOT NULL DEFAULT 0,
    board_size INTEGER NOT NULL,
    played_at  TEXT    NOT NULL DEFAULT (datetime('now'))
  );
`

export const setupTestDb = async (): Promise<void> => {
  const SQL = await initSqlJs()
  db = new SQL.Database()
  db.run(SCHEMA)
}

export const clearDb = (): void => {
  db.run('DELETE FROM games')
  db.run('DELETE FROM players')
}

export const initDb = async (): Promise<void> => {
  const SQL = await initSqlJs()
  db = existsSync(DB_PATH)
    ? new SQL.Database(readFileSync(DB_PATH))
    : new SQL.Database()
  db.run(SCHEMA)
  try { db.run(`ALTER TABLE games ADD COLUMN is_draw INTEGER NOT NULL DEFAULT 0`) } catch {}
  save()
}
