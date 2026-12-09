// src/cancelarApp.js
import Fastify from 'fastify'

export const app = Fastify()

const reservas = [{ id: 1, quarto: 12 }, { id: 2, quarto: 15 }]

app.delete('/api/reservas/:id', async (request, reply) => {
  const i = reservas.findIndex((r) => r.id === Number(request.params.id))
  if (i === -1) return reply.code(404).send({ erro: 'Reserva não encontrada' })
  reservas.splice(i, 1)
  return reply.code(204).send()
})