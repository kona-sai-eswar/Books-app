import booksData from "../data/books.json";

export const books = Object.groupBy(booksData, (book)=>book.category)
