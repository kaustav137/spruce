import { Router } from 'express'
import { all } from '../db'

const router = Router()

router.get('/', (_req, res) => {
  res.json(all(`
    SELECT
      p.name,
      COUNT(CASE WHEN g.winner_id = p.id AND g.is_draw = 0 THEN 1 END) AS wins,
      COUNT(CASE WHEN g.loser_id  = p.id AND g.is_draw = 0 THEN 1 END) AS losses,
      COUNT(CASE WHEN (g.winner_id = p.id OR g.loser_id = p.id) AND g.is_draw = 1 THEN 1 END) AS draws
    FROM players p
    LEFT JOIN games g ON p.id = g.winner_id OR p.id = g.loser_id
    GROUP BY p.id, p.name
    ORDER BY wins DESC
  `))
})

export default router
