import { getStatusText } from '../src/main'

describe('getStatusText', () => {
  const names: [string, string] = ['Alice', 'Bob']

  test('shows current player turn', () => {
    expect(getStatusText(null, 'X', names)).toBe("Alice's turn (X)")
    expect(getStatusText(null, 'O', names)).toBe("Bob's turn (O)")
  })

  test('shows winner message', () => {
    expect(getStatusText('X', 'X', names)).toBe('Alice (X) wins!')
    expect(getStatusText('O', 'O', names)).toBe('Bob (O) wins!')
  })

  test('shows draw message', () => {
    expect(getStatusText('draw', 'X', names)).toBe("It's a draw!")
  })
})
