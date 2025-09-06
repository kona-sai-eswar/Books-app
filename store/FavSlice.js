import { createSlice } from "@reduxjs/toolkit"
import favData from "../data/favorites.json"

const FavSlice= createSlice({
    name:"fav",
    initialState: favData,
    reducers:{
        toggleFav:(state,action)=>{
            let favObj=state.find((book)=>book.id===action.payload)
            if (favObj) {
                favObj.isFav = !favObj.isFav;
            }
        }
    }
})

export const {toggleFav} = FavSlice.actions
export default FavSlice.reducer