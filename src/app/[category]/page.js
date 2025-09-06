import FavButton from "@/components/FavButton";
import Link from "next/link";
import { books } from "../../../lib/bookCategories"
import styles from "./page.module.css"

const page = ({params}) => {
  const { category } = params;
  const categoryBooks = books[category] || [];
  return (
    <div className={styles.category}>
      <h2 className={styles.title}>{category.toUpperCase()}</h2>
      <ul className="books">
        {categoryBooks.map((book) => (
          
            <li key={book.id} className="book">
              
              <div className="book-data">
              <FavButton id={book.id}/>
                <Link href={`/${category}/${book.id}`}>
                <img src={book.thumbnail} alt={book.title} className="book-img" />
                <div className="author">
                  <strong>{book.title}</strong> by {book.authors.join(", ")}
                </div>
                </Link>
              </div>
              
          </li>
        ))}
      </ul>
    </div>
  )
}

export default page