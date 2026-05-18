import { configureStore } from "@reduxjs/toolkit";
import favoriteReducer from './slices/favorite'
import moviesReducer from './slices/movies'

const store=configureStore({
    reducer:{
        favorites: favoriteReducer,
        movies:moviesReducer

    }
})
export default store