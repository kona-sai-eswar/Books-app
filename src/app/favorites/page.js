"use client"

import FavButton from "@/components/FavButton"
import { useDispatch, useSelector } from "react-redux"
import booksData from "../../../data/books.json"
import Link from "next/link"

const Favorites = () => {
const allBooksMap = {};
booksData.forEach((book) => {
  allBooksMap[book.id] = book;
});

    let favs= useSelector(s=>s.favorites)
    let dispatch = useDispatch()
    let favoriteBooks=favs.filter(book=>book.isFav).map((fav) => allBooksMap[fav.id]);

    
  return (
    <>
    {
        favoriteBooks.map((book)=>
        <div className="favs">
            <div className="books">
            <div className="book">
            <div className="book-data">
        <FavButton id={book.id}/>
        <Link href={`/${book.category}/${book.id}`}>
            <div>
                <img src={book.thumbnail} alt={book.title} className="book-img" />
            </div>
            <div className="author">
                <strong>{book.title}</strong>
            </div>
        </Link>
    </div>
            </div>
        </div>
        </div>
        )
    }
    </>
  )
}

export default Favorites