import { PrismaMariaDb } from '@prisma/adapter-mariadb'
import { PrismaClient } from './generated/prisma/client'
import Fastify from 'fastify'

const adapter = new PrismaMariaDb({
    host: 'localhost',
    port: 3308,
    user: 'root',
    password: 'root',
    database: 'escola',
    allowPublicKeyRetrieval: true,
})

const prisma = new PrismaClient({ adapter })

const app = Fastify({
    logger: true
})


// Declare a route
app.get('/alunos', () => prisma.aluno.findMany())

// Run the server!
app.listen({ port: 3000 }, function (err, address) {
    if (err) {
        app.log.error(err)
        process.exit(1)
}
})