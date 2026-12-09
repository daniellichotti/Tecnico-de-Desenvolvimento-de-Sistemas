// src/periodoApp.js
import Fastify from 'fastify'
import { calcularTotal } from './ReservaFacil.js'

export const app = Fastify()

const DIA = 24 * 60 * 60 * 1000

app.post('/api/reservas', async (request, reply) => {
  const checkin = new Date(request.body.checkin)
  const checkout = new Date(request.body.checkout)
  if (checkin < new Date())
    return reply.code(400).send({ erro: 'Data no passado' })
  if (checkout <= checkin)
    return reply.code(400).send({ erro: 'Período inválido' })
  const noites = (checkout - checkin) / DIA
  const total = calcularTotal(262.5, noites)
  return reply.code(201).send({ quarto: request.body.quarto, total })
})