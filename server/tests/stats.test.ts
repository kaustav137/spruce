import request from 'supertest'
import app from '../src/app'
import { setupTestDb, clearDb } from '../src/db'

beforeAll(async () => { await setupTestDb() })
beforeEach(() => { clearDb() })

describe('GET /stats', () => {
  test('returns empty array when no games have been played', async () => {
    const res = await request(app).get('/stats')
    expect(res.status).toBe(200)
    expect(res.body).toEqual([])
  })

  test('counts wins and losses correctly', async () => {
    await request(app)
      .post('/game')
      .send({ player1: 'Alice', player2: 'Bob', boardSize: 3, isDraw: false })

    const res = await request(app).get('/stats')
    const alice = res.body.find((s: { name: string }) => s.name === 'Alice')
    const bob   = res.body.find((s: { name: string }) => s.name === 'Bob')

    expect(alice).toMatchObject({ wins: 1, losses: 0, draws: 0 })
    expect(bob).toMatchObject({ wins: 0, losses: 1, draws: 0 })
  })

  test('counts draws for both players', async () => {
    await request(app)
      .post('/game')
      .send({ player1: 'Alice', player2: 'Bob', boardSize: 3, isDraw: true })

    const res = await request(app).get('/stats')
    const alice = res.body.find((s: { name: string }) => s.name === 'Alice')
    const bob   = res.body.find((s: { name: string }) => s.name === 'Bob')

    expect(alice).toMatchObject({ wins: 0, losses: 0, draws: 1 })
    expect(bob).toMatchObject({ wins: 0, losses: 0, draws: 1 })
  })

  test('orders players by wins descending', async () => {
    await request(app).post('/game').send({ player1: 'Alice', player2: 'Bob', boardSize: 3, isDraw: false })
    await request(app).post('/game').send({ player1: 'Alice', player2: 'Bob', boardSize: 3, isDraw: false })
    await request(app).post('/game').send({ player1: 'Bob', player2: 'Alice', boardSize: 3, isDraw: false })

    const res = await request(app).get('/stats')
    expect(res.body[0].name).toBe('Alice') // 2 wins
    expect(res.body[1].name).toBe('Bob')   // 1 win
  })

  test('accumulates stats across multiple games', async () => {
    await request(app).post('/game').send({ player1: 'Alice', player2: 'Bob', boardSize: 3, isDraw: false })
    await request(app).post('/game').send({ player1: 'Bob', player2: 'Alice', boardSize: 3, isDraw: false })
    await request(app).post('/game').send({ player1: 'Alice', player2: 'Bob', boardSize: 3, isDraw: true })

    const res = await request(app).get('/stats')
    const alice = res.body.find((s: { name: string }) => s.name === 'Alice')
    expect(alice).toMatchObject({ wins: 1, losses: 1, draws: 1 })
  })
})
