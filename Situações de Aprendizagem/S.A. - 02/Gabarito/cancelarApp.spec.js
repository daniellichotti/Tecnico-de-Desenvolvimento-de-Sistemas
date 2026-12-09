// src/cancelarApp.test.js
import request from 'supertest'
import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { app } from './cancelarApp.js'

describe('DELETE /api/reservas/:id', () => {
  beforeAll(async () => { await app.ready() })
  afterAll(() => app.close())

  it('cancela a reserva 1: 204', async () => {
    const res = await request(app.server).delete('/api/reservas/1')
    expect(res.status).toBe(204)
  })

  it('cancelar a reserva 1 de novo: 404', async () => {
    const res = await request(app.server).delete('/api/reservas/1')
    expect(res.status).toBe(404)
  })

  it('reserva inexistente: 404 com mensagem', async () => {
    const res = await request(app.server).delete('/api/reservas/999')
    expect(res.status).toBe(404)
    expect(res.body.erro).toBe('Reserva não encontrada')
  })
})