import { makeBoard, makeCounters, cloneCounters, applyMove } from '../src/game'

describe('makeBoard', () => {
  test('returns n×n grid of nulls', () => {
    const board = makeBoard(3)
    expect(board).toHaveLength(3)
    board.forEach(row => {
      expect(row).toHaveLength(3)
      row.forEach(cell => expect(cell).toBeNull())
    })
  })

  test('works for larger board sizes', () => {
    const board = makeBoard(10)
    expect(board).toHaveLength(10)
    board.forEach(row => expect(row).toHaveLength(10))
  })
})

describe('makeCounters', () => {
  test('initializes all counters to zero', () => {
    const c = makeCounters(3)
    expect(c.diag).toEqual([0, 0])
    expect(c.antiDiag).toEqual([0, 0])
    c.rows.forEach(r => expect(r).toEqual([0, 0]))
    c.cols.forEach(col => expect(col).toEqual([0, 0]))
  })

  test('creates correct number of row and column counters', () => {
    const c = makeCounters(5)
    expect(c.rows).toHaveLength(5)
    expect(c.cols).toHaveLength(5)
  })
})

describe('cloneCounters', () => {
  test('produces an independent deep copy', () => {
    const original = makeCounters(3)
    const clone = cloneCounters(original)
    clone.rows[0][0] = 99
    clone.diag[0] = 99
    clone.antiDiag[1] = 99
    expect(original.rows[0][0]).toBe(0)
    expect(original.diag[0]).toBe(0)
    expect(original.antiDiag[1]).toBe(0)
  })
})

describe('applyMove', () => {
  test('returns false for non-winning moves', () => {
    const c = makeCounters(3)
    expect(applyMove(c, 0, 0, 3, 'X')).toBe(false)
    expect(applyMove(c, 1, 1, 3, 'X')).toBe(false)
  })

  test('detects a row win', () => {
    const c = makeCounters(3)
    applyMove(c, 0, 0, 3, 'X')
    applyMove(c, 0, 1, 3, 'X')
    expect(applyMove(c, 0, 2, 3, 'X')).toBe(true)
  })

  test('detects a column win', () => {
    const c = makeCounters(3)
    applyMove(c, 0, 0, 3, 'X')
    applyMove(c, 1, 0, 3, 'X')
    expect(applyMove(c, 2, 0, 3, 'X')).toBe(true)
  })

  test('detects a main diagonal win', () => {
    const c = makeCounters(3)
    applyMove(c, 0, 0, 3, 'X')
    applyMove(c, 1, 1, 3, 'X')
    expect(applyMove(c, 2, 2, 3, 'X')).toBe(true)
  })

  test('detects an anti-diagonal win', () => {
    const c = makeCounters(3)
    applyMove(c, 0, 2, 3, 'X')
    applyMove(c, 1, 1, 3, 'X')
    expect(applyMove(c, 2, 0, 3, 'X')).toBe(true)
  })

  test('does not mix X and O counters', () => {
    const c = makeCounters(3)
    applyMove(c, 0, 0, 3, 'X')
    applyMove(c, 0, 1, 3, 'X')
    expect(applyMove(c, 0, 2, 3, 'O')).toBe(false)
  })

  test('works on larger boards', () => {
    const c = makeCounters(5)
    for (let i = 0; i < 4; i++) applyMove(c, i, 0, 5, 'O')
    expect(applyMove(c, 4, 0, 5, 'O')).toBe(true)
  })
})
