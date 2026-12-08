import { prisma } from '../database/connection.js'

export async function listAllBooksService() {
    const books = await prisma.books.findMany()

    return books
}

export async function createBookService(body) {
    const { title, author, year, genre, available } = body

    const book = await prisma.books.create({
        data: { title, author, year, genre, available }
    })

    return book
}

export async function updateBookService(id, body) {
    const { title, author, year, genre, available } = body

    const book = await prisma.books.update({
        where: { id },
        data: { title, author, year, genre, available }
    })

    return book
}

export async function deleteBookService(id) {
    const book = await prisma.books.delete({
        where: { id }
    })

    return book
}
