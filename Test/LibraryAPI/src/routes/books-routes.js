import { deleteBook, getAllBooks, postBook, putBook } from '../controller/books-controller.js'

export async function booksRoutes(app) {

    app.get('/', getAllBooks)
    app.post('/', postBook)
    app.put('/:id', putBook)
    app.delete('/:id', deleteBook)
}