import React from 'react'
import styled from 'styled-components'

const Table = styled.table`
  border-collapse: collapse;
  min-width: 260px;
  th, td {
    border: 1px solid #ddd;
    padding: 8px 14px;
    text-align: center;
  }
  th { background: #eee; font-weight: 600; }
`

type Stat = { name: string; wins: number; losses: number; draws: number }

export const Stats = ({ stats }: { stats: Stat[] }) => {
  if (stats.length === 0) return null
  return (
    <Table>
      <thead>
        <tr><th>Player</th><th>Wins</th><th>Losses</th><th>Draws</th></tr>
      </thead>
      <tbody>
        {stats.map(s => (
          <tr key={s.name}>
            <td>{s.name}</td>
            <td>{s.wins}</td>
            <td>{s.losses}</td>
            <td>{s.draws}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  )
}
