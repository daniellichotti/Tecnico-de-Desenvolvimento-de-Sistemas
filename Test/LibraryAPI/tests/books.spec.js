import { describe, it, expect, beforeAll, beforeEach, afterAll, afterEach} from 'vitest'
import request from 'supertest'
import { buildApp } from '../src/app.js'

describe('testar endpoints', () => {
    const app = buildApp()

    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    it('GET /books', async () => {
        const response = await request(app.server).get('/books')

        expect(response.status).toBe(200)
        expect(response.body).toEqual([
            {
                "id": "123e4567-e89b-12d3-a456-426614174000",
                "title": "O Senhor dos Anis",
                "author": "J.R.R. Tolkien",
                "year": 1954,
                "genre": "Aventura",
                "available": 1
            }
    ])
    })
})