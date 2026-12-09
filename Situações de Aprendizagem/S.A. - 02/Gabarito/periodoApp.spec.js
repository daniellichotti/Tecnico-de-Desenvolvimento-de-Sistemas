// src/periodoApp.test.js
import request from 'supertest'
import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { app } from './periodoApp.js'

describe('POST /api/reservas · RN18', () => {
  beforeAll(async () => { await app.ready() })
  afterAll(() => app.close())

  it('check-out antes do check-in: 400', async () => {
    const res = await request(app.server).post('/api/reservas')
      .send({ quarto: 12, checkin: '2030-03-12', checkout: '2030-03-10' })
    expect(res.status).toBe(400)
    expect(res.body.erro).toBe('Período inválido')
  })

  it('check-in e check-out na mesma data: 400', async () => {
    const res = await request(app.server).post('/api/reservas')
      .send({ quarto: 12, checkin: '2030-03-12', checkout: '2030-03-12' })
    expect(res.status).toBe(400)
    expect(res.body.erro).toBe('Período inválido')
  })
})