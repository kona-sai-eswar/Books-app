import { configureStore } from "@reduxjs/toolkit"
import favReducer from "./FavSlice"

const store = configureStore({
    reducer:{
        "favorites":favReducer
    }
})

export default store