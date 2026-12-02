import { db } from '../database/connection.js'

export async function getAllBooks() {
    const [ books ] = await db.query("SELECT * FROM books")

    return books
}