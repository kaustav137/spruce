import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Player } from './types'
import { makeBoard, makeCounters, cloneCounters, applyMove } from './game'
import { GlobalStyle, Page, Title, Row, Label, Input, Status, Btn } from './styles'
import { Board } from './components/Board'
import { Stats } from './components/Stats'

type StatEntry = { name: string; wins: number; losses: number; draws: number }
const API = 'http://localhost:3001'

export function getStatusText(winner: Player | 'draw' | null, current: Player, names: [string, string]): string {
  if (winner === 'draw') return "It's a draw!"
  if (winner) return `${winner === 'X' ? names[0] : names[1]} (${winner}) wins!`
  return `${current === 'X' ? names[0] : names[1]}'s turn (${current})`
}

export const Main = () => {
  const [size, setSize] = useState(3)
  const [names, setNames] = useState<[string, string]>(['Player X', 'Player O'])
  const [board, setBoard] = useState(() => makeBoard(3))
  const [counters, setCounters] = useState(() => makeCounters(3))
  const [current, setCurrent] = useState<Player>('X')
  const [winner, setWinner] = useState<Player | 'draw' | null>(null)
  const [moves, setMoves] = useState(0)
  const [stats, setStats] = useState<StatEntry[]>([])

  const fetchStats = () =>
    axios.get(`${API}/stats`).then(r => setStats(r.data)).catch(() => {})

  useEffect(() => { fetchStats() }, [])

  const reset = (n = size) => {
    setBoard(makeBoard(n))
    setCounters(makeCounters(n))
    setCurrent('X')
    setWinner(null)
    setMoves(0)
  }

  const onSizeChange = (raw: string) => {
    const parsed = parseInt(raw)
    if (isNaN(parsed)) return
    const n = Math.max(3, Math.min(15, parsed))
    setSize(n)
    reset(n)
  }

  const onCellClick = (r: number, c: number) => {
    if (winner || board[r][c]) return

    const newBoard = board.map(row => [...row])
    newBoard[r][c] = current

    const nc = cloneCounters(counters)
    const won = applyMove(nc, r, c, size, current)
    const newMoves = moves + 1

    setBoard(newBoard)
    setCounters(nc)
    setMoves(newMoves)

    if (won) {
      setWinner(current)
      const [player1, player2] = current === 'X' ? names : [names[1], names[0]]
      axios.post(`${API}/game`, { player1, player2, boardSize: size, isDraw: false })
        .then(fetchStats).catch(() => {})
    } else if (newMoves === size * size) {
      setWinner('draw')
      axios.post(`${API}/game`, { player1: names[0], player2: names[1], boardSize: size, isDraw: true })
        .then(fetchStats).catch(() => {})
    } else {
      setCurrent(current === 'X' ? 'O' : 'X')
    }
  }

  const statusText = getStatusText(winner, current, names)

  return (
    <>
      <GlobalStyle />
      <Page>
        <Title>Tic-Tac-Toe</Title>

        <Row>
          <Label>X Player</Label>
          <Input value={names[0]} onChange={e => setNames([e.target.value, names[1]])} />
          <Label>O Player</Label>
          <Input value={names[1]} onChange={e => setNames([names[0], e.target.value])} />
        </Row>

        <Row>
          <Label>Board size (3–15)</Label>
          <Input
            type="number"
            min={3}
            max={15}
            value={size}
            onChange={e => onSizeChange(e.target.value)}
            style={{ width: 60 }}
          />
        </Row>

        <Status>{statusText}</Status>
        <Board board={board} onCellClick={onCellClick} disabled={!!winner} />
        <Btn onClick={() => reset()}>New Game</Btn>
        <Stats stats={stats} />
      </Page>
    </>
  )
}
