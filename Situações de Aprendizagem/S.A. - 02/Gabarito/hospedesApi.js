// src/hospedesApp.js
import Fastify from 'fastify'

export const app = Fastify()

let proximoId = 1

app.post('/api/hospedes', async (request, reply) => {
    const { nome, email } = request.body
    if (!nome) return reply.code(400).send({ erro: 'Nome obrigatório' })
    if (!email || !email.includes('@'))
        return reply.code(400).send({ erro: 'E-mail inválido' })
    return reply.code(201).send({ id: proximoId++, nome, email })
})