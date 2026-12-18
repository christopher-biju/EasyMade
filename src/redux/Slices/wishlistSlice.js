import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
    name: "wishlist",
    initialState: {
        allWishlist: [],
        filterWishlist: []
    },
    reducers: {
        searchWishlistRecipe: (state, action) => {
            state.allWishlist = state.filterWishlist.filter(item => item.name.toLowerCase().includes(action.payload.toLowerCase()))
        },
        addToWishlist: (state, action) => {
            state.allWishlist.push(action.payload)
            state.filterWishlist.push(action.payload)
        },
        emptyWishlist: (state, action) => {
            state.allWishlist = []
            state.filterWishlist = []
        },
        removeFromWishlist: (state, action) => {
            state.allWishlist = state.allWishlist.filter(item => item.id != action.payload)
            state.filterWishlist = state.filterWishlist.filter(item => item.id != action.payload)
        }
    }
})
export const { addToWishlist, emptyWishlist, removeFromWishlist, searchWishlistRecipe } = wishlistSlice.actions
export default wishlistSlice.reducer