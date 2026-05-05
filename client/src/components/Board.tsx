import React from 'react'
import styled from 'styled-components'
import { CellValue } from '../types'

const BoardWrap = styled.div`
  width: min(480px, 90vw);
`

const Grid = styled.div<{ $n: number }>`
  display: grid;
  grid-template-columns: repeat(${p => p.$n}, 1fr);
  gap: 3px;
`

const CellBtn = styled.button<{ $filled: boolean; $n: number }>`
  width: 100%;
  aspect-ratio: 1;
  border: 2px solid #333;
  border-radius: 4px;
  background: ${p => (p.$filled ? '#f0f0f0' : '#fff')};
  font-size: ${p => Math.max(12, Math.floor(108 / p.$n))}px;
  font-weight: 700;
  cursor: ${p => (p.$filled ? 'default' : 'pointer')};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  &:hover:not(:disabled) { background: #ddeeff; }
`

type Props = {
  board: CellValue[][]
  onCellClick: (r: number, c: number) => void
  disabled: boolean
}

export const Board = ({ board, onCellClick, disabled }: Props) => {
  const n = board.length
  return (
    <BoardWrap>
      <Grid $n={n}>
        {board.map((row, r) =>
          row.map((cell, c) => (
            <CellBtn
              key={`${r}-${c}`}
              $filled={!!cell}
              $n={n}
              onClick={() => onCellClick(r, c)}
              disabled={disabled || !!cell}
            >
              {cell}
            </CellBtn>
          ))
        )}
      </Grid>
    </BoardWrap>
  )
}
