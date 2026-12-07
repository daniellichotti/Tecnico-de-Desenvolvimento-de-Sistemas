import { db } from '../database/connection.js'
import { v4 } from 'uuid'

export async function listAllBooksService() {
    const [ books ] = await db.query("SELECT * FROM books")

    return books
}

export async function createBookService(body) {
    const { title, author, year, genre, available } = body

    const insertQuery = "INSERT INTO books (id, title, author, year, genre, available) VALUES (?, ?, ?, ?, ?, ?)"

    const [ book ] = await db.query(insertQuery, [v4(), title, author, year, genre, available])

    return book
}

export async function updateBookService(id, body) {
    const { title, author, year, genre, available } = body

    const insertQuery = "UPDATE books SET title = ?, author = ?, year = ?, genre = ?, available = ? WHERE id = ?"

    const [ book ] = await db.query(insertQuery, [title, author, year, genre, available, id])

    return book
}

export async function deleteBookService(id) {

    const insertQuery = "DELETE FROM books WHERE id = ?"

    const [ book ] = await db.query(insertQuery, [id])

    return book
}