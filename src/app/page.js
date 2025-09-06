// "use client";
// import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {books} from "../../lib/bookCategories"
import FavButton from "@/components/FavButton";

export default function Home() {
  // console.log(books)
  
  return (
    <>
    <h2 className="title">Books </h2>
  {Object.entries(books).map(([category, booksArray]) => (
    <div key={category} className="category">
      <div className="cat-list">
      <h2>{category.toUpperCase()}</h2>
      <ul className="books">
        {booksArray.map((book) => (
          <li key={book.id} className="book">
            <div className="book-data">
            <FavButton id={book.id}/>
            <Link href={`/${category}/${book.id}`}>
              <div>
                  <img src={book.thumbnail} alt={book.title} className="book-img" />
                </div>
                <div className="author">
                  <strong>{book.title}</strong> by {book.authors.join(", ")}
                </div>
              
            </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
    </div>
  ))}
</>
  );
}
