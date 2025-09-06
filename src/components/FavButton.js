"use client"
import { useDispatch, useSelector } from "react-redux"
import { toggleFav } from "../../store/FavSlice"

const FavButton = ({id}) => {
    let favdata=useSelector(s=>s.favorites)
    let dispatch = useDispatch()
    let favItem=favdata.find(book=>book.id===id)
  return (
    <div className="fav-btn">
        <button onClick={()=>dispatch(toggleFav(id))}>{favItem?.isFav?"❤️" : "🤍" }</button>
    </div>
  )
}

export default FavButton