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
/*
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
*/
    })

    it('POST /books', async () => {
            const payload = { 
                title: "Teste Post", 
                author: "Autor de teste", 
                year: 1993, 
                genre: "Teste", 
                available: true 
            }

            const response = await request(app.server).post('/books').send(payload)
            
            expect(response.status).toBe(201)
        })

    it('PUT /books', async () => {

            const livroCriado = await request(app.server).post('/books').send({ 
                title: "Teste PUT", 
                author: "Autor de teste PUT", 
                year: 1993, 
                genre: "Teste", 
                available: true 
            })

            const id = livroCriado.body.id

            const payload = { 
                title: "Teste Put ATUALIZADO", 
                author: "Autor de teste Put ATUALIZADO", 
                year: 1993, 
                genre: "Teste", 
                available: true 
            }

            const response = await request(app.server).put(`/books/${id}`).send(payload)
            
            expect(response.status).toBe(200)
        })


    it('DELETE /books', async () => {

            const livroCriado = await request(app.server).post('/books').send({ 
                title: "Teste DELETE", 
                author: "Autor de teste DELETE", 
                year: 1993, 
                genre: "Teste", 
                available: true 
            })

            const id = livroCriado.body.id

            const response = await request(app.server).delete(`/books/${id}`)
            
            expect(response.status).toBe(200)
        })

})