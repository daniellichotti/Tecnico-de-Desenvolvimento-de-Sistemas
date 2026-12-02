import { listAllBooks } from '../controller/books-controller.js'

export async function booksRoutes(app) {

    app.get('/', listAllBooks)
}