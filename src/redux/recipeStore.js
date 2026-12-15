import { configureStore } from "@reduxjs/toolkit";
import recipesSlice from "./Slices/recipesSlice"

const recipeStore = configureStore({
    reducer:{
        recipesReducer:recipesSlice
    }
})

export default recipeStore