import Fastify from 'fastify'
import { orders } from './db'

export const app = Fastify({
    logger: true
})


app.get('/orders', function (request, reply) {
    reply.send(orders)
})

app.post('/orders', function (request, reply) {
    orders.push(request.body)

    reply.code(201).send(orders[orders.length-1])
})

app.listen({ port: 3000 }, function (err, address) {
    if (err) {
        app.log.error(err)
        process.exit(1)
    }
})