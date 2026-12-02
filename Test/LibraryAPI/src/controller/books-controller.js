import { getAllBooks } from "../services/books-services.js"


export async function listAllBooks(req, res) {
        const books = await getAllBooks()

        res.code(200).send(books)
}