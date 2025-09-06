"use client"
import { books } from "../../../../lib/bookCategories"
import booksData from "../../../../data/books.json"
import favoritesData from "../../../../data/favorites.json"
import styles from "./page.module.css"
import { useState } from "react"
import FavButton from "@/components/FavButton"

const page = ({params}) => {
  const {category, id} = params
  const book = books[category]?.find(book=>book.id===id)
  const fav= booksData.find(book=>book.id===id)
  const [isfav, setIsFav]=useState(fav.isFav)
    return (
      <div className={styles.container}>
        <div className={styles.bookData}>
                <div className={styles.bookImg}>
                  <img src={book.thumbnail} alt={book.title} />
                </div>
                <div className={styles.bookDetails}>
                <FavButton id={book.id}/>
                  <h1 className={styles.title}>{book.title}</h1>
                  <div className={styles.author}><span style={{fontWeight:"bold"}}>{book.authors.length===1?"Author:":"Authors"}</span> {book.authors.join(", ")}</div>
                  <div className={styles.desc}>{book.description}</div>
                </div>
              </div>
      </div>
    )
  }
  
  export default page