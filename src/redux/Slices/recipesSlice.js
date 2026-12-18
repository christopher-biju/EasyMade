import { faL } from "@fortawesome/free-solid-svg-icons";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const getAllRecipes = createAsyncThunk("recipesSlice / getAllRecipes", async () => {
    const result = await axios.get("https://dummyjson.com/recipes")
    console.log(result);
    return result.data.recipes
})

const recipesSlice = createSlice({
    name: "recipesSlice",
    initialState: {
        loading: true,
        recipes: [],
        filterRecipes: [],
        error: ""
    },
    reducers: {
        searchRecipe: (state, action) => {
            state.recipes = state.filterRecipes.filter(item => item.name.toLowerCase().includes(action.payload.toLowerCase()))
        }
    },
    extraReducers: (builder) => {
        builder.addCase(getAllRecipes.fulfilled, (state, action) => {
            state.loading = false
            state.recipes = action.payload
            state.filterRecipes = action.payload
            state.error = ""
        })
        builder.addCase(getAllRecipes.pending, (state, action) => {
            state.loading = true
            state.recipes = []
            state.filterRecipes = []
            state.error = ""
        })
        builder.addCase(getAllRecipes.rejected, (state, action) => {
            state.loading = false
            state.recipes = []
            state.filterRecipes = []
            state.error = "API Call Failed"
        })
    }
})
export const { searchRecipe } = recipesSlice.actions
export default recipesSlice.reducer