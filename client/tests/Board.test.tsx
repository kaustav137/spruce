import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { Board } from '../src/components/Board'
import { CellValue } from '../src/types'

const emptyBoard = (n: number): CellValue[][] =>
  Array.from({ length: n }, () => Array<CellValue>(n).fill(null))

describe('Board', () => {
  test('renders n×n cells', () => {
    render(<Board board={emptyBoard(3)} onCellClick={jest.fn()} disabled={false} />)
    expect(screen.getAllByRole('button')).toHaveLength(9)
  })

  test('renders correct number of cells for a larger board', () => {
    render(<Board board={emptyBoard(5)} onCellClick={jest.fn()} disabled={false} />)
    expect(screen.getAllByRole('button')).toHaveLength(25)
  })

  test('calls onCellClick with correct row and column', () => {
    const onClick = jest.fn()
    render(<Board board={emptyBoard(3)} onCellClick={onClick} disabled={false} />)
    const buttons = screen.getAllByRole('button')
    fireEvent.click(buttons[4]) // index 4 = row 1, col 1
    expect(onClick).toHaveBeenCalledWith(1, 1)
  })

  test('filled cells are disabled', () => {
    const board = emptyBoard(3)
    board[0][0] = 'X'
    render(<Board board={board} onCellClick={jest.fn()} disabled={false} />)
    const buttons = screen.getAllByRole('button')
    expect(buttons[0]).toBeDisabled()
    expect(buttons[1]).not.toBeDisabled()
  })

  test('all cells are disabled when disabled prop is true', () => {
    render(<Board board={emptyBoard(3)} onCellClick={jest.fn()} disabled={true} />)
    screen.getAllByRole('button').forEach(btn => expect(btn).toBeDisabled())
  })

  test('displays cell values', () => {
    const board = emptyBoard(3)
    board[0][0] = 'X'
    board[1][1] = 'O'
    render(<Board board={board} onCellClick={jest.fn()} disabled={false} />)
    expect(screen.getByText('X')).toBeInTheDocument()
    expect(screen.getByText('O')).toBeInTheDocument()
  })
})
