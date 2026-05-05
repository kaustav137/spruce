import styled, { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: sans-serif; background: #f5f5f5; color: #222; }
`

export const Page = styled.div`
  max-width: 640px;
  margin: 40px auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
`

export const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
`

export const Row = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
`

export const Label = styled.label`
  font-size: 0.875rem;
  color: #555;
`

export const Input = styled.input`
  border: 1px solid #bbb;
  border-radius: 4px;
  padding: 5px 8px;
  font-size: 0.95rem;
  width: 110px;
`

export const Status = styled.p`
  font-size: 1.1rem;
  font-weight: 500;
  min-height: 1.5em;
  text-align: center;
`

export const Btn = styled.button`
  padding: 8px 22px;
  background: #222;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 0.95rem;
  cursor: pointer;
  &:hover { background: #444; }
`
