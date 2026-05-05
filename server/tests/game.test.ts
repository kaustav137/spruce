import request from 'supertest'
import app from '../src/app'
import { setupTestDb, clearDb } from '../src/db'

beforeAll(async () => { await setupTestDb() })
beforeEach(() => { clearDb() })

describe('POST /game', () => {
  test('records a win and responds ok', async () => {
    const res = await request(app)
      .post('/game')
      .send({ player1: 'Alice', player2: 'Bob', boardSize: 3, isDraw: false })
    expect(res.status).toBe(200)
    expect(res.body).toEqual({ ok: true })
  })

  test('records a draw and responds ok', async () => {
    const res = await request(app)
      .post('/game')
      .send({ player1: 'Alice', player2: 'Bob', boardSize: 3, isDraw: true })
    expect(res.status).toBe(200)
    expect(res.body).toEqual({ ok: true })
  })

  test('creates players that did not exist yet', async () => {
    await request(app)
      .post('/game')
      .send({ player1: 'NewPlayerA', player2: 'NewPlayerB', boardSize: 3, isDraw: false })
    const stats = await request(app).get('/stats')
    const names = stats.body.map((s: { name: string }) => s.name)
    expect(names).toContain('NewPlayerA')
    expect(names).toContain('NewPlayerB')
  })

  test('returns 400 when required fields are missing', async () => {
    const res = await request(app).post('/game').send({ player1: 'Alice' })
    expect(res.status).toBe(400)
  })
})
