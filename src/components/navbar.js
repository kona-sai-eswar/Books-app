import Link from "next/link"
import { books } from "../../lib/bookCategories"
import NavLink from "./NavLink"

const Navbar = () => {

  return (
    <div className="navbar">
        <div className="nav-home"><NavLink href="/">HOME</NavLink></div>
        <div className="nav-fav"><NavLink href="/favorites">FAVORITES</NavLink></div>
        <div>
        <ul className="nav-cat">
            {
                Object.keys(books).map(book=>(<li key={book}><NavLink href={`/${book}`}>{book.toUpperCase()}</NavLink></li>))
            }
        </ul>
        </div>
    </div>
  )
}

export default Navbar