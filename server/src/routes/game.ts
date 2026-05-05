import { Router } from 'express'
import { run, get } from '../db'

const router = Router()

router.post('/', (req, res) => {
  const { player1, player2, boardSize, isDraw } = req.body as {
    player1: string; player2: string; boardSize: number; isDraw: boolean
  }
  if (!player1 || !player2 || !boardSize) {
    res.status(400).json({ error: 'player1, player2 and boardSize are required' })
    return
  }

  run(`INSERT OR IGNORE INTO players (name) VALUES (?)`, [player1])
  run(`INSERT OR IGNORE INTO players (name) VALUES (?)`, [player2])
  const row1 = get(`SELECT id FROM players WHERE name = ?`, [player1])
  const row2 = get(`SELECT id FROM players WHERE name = ?`, [player2])

  run(`INSERT INTO games (winner_id, loser_id, is_draw, board_size) VALUES (?, ?, ?, ?)`, [
    row1!.id as number,
    row2!.id as number,
    isDraw ? 1 : 0,
    boardSize,
  ])

  res.json({ ok: true })
})

export default router
