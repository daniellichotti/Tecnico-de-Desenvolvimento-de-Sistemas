import { listAllBooksService,  createBookService, updateBookService, deleteBookService} from "../services/books-services.js"


export async function getAllBooks(req, res) {
        const books = await listAllBooksService()

        res.code(200).send(books)
}

export async function postBook(req, res) {
        const book = await createBookService(req.body)

        res.code(201).send(book)
}

export async function putBook(req, res) {
        const book = await updateBookService(req.params.id, req.body)

        res.code(200).send(book)
}

export async function deleteBook(req, res) {
        const book = await deleteBookService(req.params.id)

        res.code(200).send(book)
}