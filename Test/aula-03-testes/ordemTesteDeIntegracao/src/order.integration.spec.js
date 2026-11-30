import { describe, it, expect, beforeAll, beforeEach, afterAll, afterEach} from 'vitest'
import request from 'supertest'
import { orders } from './db'
import { app } from './order.js'

describe('GET /orders (Integração)', () => {
    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.ready()
    })

    it('testa se o endpoint retorna uma lista de ordens', async () => {
        const response = await request(app.server).get('/orders')

        expect(response.status).toBe(200)
        expect(response.body).toEqual(orders)
    })
})