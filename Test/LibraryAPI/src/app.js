import Fastify from 'fastify'
import cors from '@fastify/cors'
import { booksRoutes } from './routes/books-routes.js'

export function buildApp(){

    const app = Fastify({ logger: true })

    app.register(cors, { origin: '*' })

    app.register(booksRoutes, { prefix: '/books'})

    return app
}