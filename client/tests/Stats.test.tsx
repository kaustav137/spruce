import React from 'react'
import { render, screen } from '@testing-library/react'
import { Stats } from '../src/components/Stats'

describe('Stats', () => {
  test('renders nothing when stats array is empty', () => {
    const { container } = render(<Stats stats={[]} />)
    expect(container.firstChild).toBeNull()
  })

  test('renders a row for each player', () => {
    const stats = [
      { name: 'Alice', wins: 3, losses: 1, draws: 2 },
      { name: 'Bob', wins: 1, losses: 3, draws: 2 },
    ]
    render(<Stats stats={stats} />)
    expect(screen.getByText('Alice')).toBeInTheDocument()
    expect(screen.getByText('Bob')).toBeInTheDocument()
  })

  test('shows correct win, loss, and draw counts', () => {
    render(<Stats stats={[{ name: 'Alice', wins: 5, losses: 2, draws: 1 }]} />)
    expect(screen.getByText('5')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByText('1')).toBeInTheDocument()
  })

  test('shows all four column headers', () => {
    render(<Stats stats={[{ name: 'Alice', wins: 1, losses: 0, draws: 0 }]} />)
    expect(screen.getByText('Player')).toBeInTheDocument()
    expect(screen.getByText('Wins')).toBeInTheDocument()
    expect(screen.getByText('Losses')).toBeInTheDocument()
    expect(screen.getByText('Draws')).toBeInTheDocument()
  })
})
