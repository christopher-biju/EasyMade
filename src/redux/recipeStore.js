import { configureStore } from "@reduxjs/toolkit";
import recipesSlice from "./Slices/recipesSlice"
import wishlistSlice from "./Slices/wishlistSlice"

const recipeStore = configureStore({
    reducer:{
        recipesReducer:recipesSlice,
        wishlistReducer:wishlistSlice
    }
})

export default recipeStore