import { Player, CellValue } from './types'

export type Counters = {
  rows: number[][]   // rows[r][0] = X count, rows[r][1] = O count
  cols: number[][]
  diag: number[]     // main diagonal (r === c)
  antiDiag: number[] // anti-diagonal (r + c === n - 1)
}

export const makeBoard = (n: number): CellValue[][] =>
  Array.from({ length: n }, () => Array<CellValue>(n).fill(null))

export const makeCounters = (n: number): Counters => ({
  rows: Array.from({ length: n }, () => [0, 0]),
  cols: Array.from({ length: n }, () => [0, 0]),
  diag: [0, 0],
  antiDiag: [0, 0],
})

export const cloneCounters = (c: Counters): Counters => ({
  rows: c.rows.map(r => [...r]),
  cols: c.cols.map(col => [...col]),
  diag: [...c.diag],
  antiDiag: [...c.antiDiag],
})

// Mutates counters in place; returns true if this move wins the game.
// O(1): only the 4 counters touched by this move are checked.
export const applyMove = (c: Counters, r: number, col: number, n: number, p: Player): boolean => {
  const i = p === 'X' ? 0 : 1
  c.rows[r][i]++
  c.cols[col][i]++
  if (r === col) c.diag[i]++
  if (r + col === n - 1) c.antiDiag[i]++
  return c.rows[r][i] === n || c.cols[col][i] === n || c.diag[i] === n || c.antiDiag[i] === n
}
