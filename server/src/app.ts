import express from 'express'
import cors from 'cors'
import gameRouter from './routes/game'
import statsRouter from './routes/stats'

const app = express()
app.use(cors())
app.use(express.json())
app.use('/game', gameRouter)
app.use('/stats', statsRouter)

export default app
