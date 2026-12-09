import request from 'supertest'
import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { app } from './hospedesApi'

describe('POST /api/hospedes', () => {
    beforeAll(async () => { await app.ready() })
    afterAll(() => app.close())

    it('dados corretos → status 201, com o nome no corpo e um id definido;', async () => {
        const response = await request(app.server).post('/api/hospedes')
            .send({
                nome: 'Gabriel',
                email: 'gabizinho_da_night@bool.com'
            })
        
        expect(response.status).toBe(201)
        expect(response.body.nome).toBe('Gabriel')
        expect(response.body.id).toBeDefined()
    })

    it('sem nome → status 400 e mensagem "Nome obrigatório"', async () => {
        const response = await request(app.server).post('/api/hospedes')
            .send({
                email: 'gabizinho_da_night@bool.com'
            })
        
        expect(response.status).toBe(400)
        expect(response.body.erro).toBe('Nome obrigatório')
    })

    it('e-mail sem @ → status 400 e mensagem "E-mail inválido".', async () => {
        const response = await request(app.server).post('/api/hospedes')
            .send({
                nome: 'Gabriel',
                email: 'gabizinho_da_night.bool.com'
            })
        
        expect(response.status).toBe(400)
        expect(response.body.erro).toBe('E-mail inválido')
    })
})