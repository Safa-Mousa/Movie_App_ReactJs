import { createSlice } from "@reduxjs/toolkit";

const favoriteSlice = createSlice({
    name: "favorite",
    initialState: {
        items: []
    },
    reducers: {
        addToFavorites: (state, action) => {
            const movie = action.payload;
            const index = state.items.findIndex((item) => item.id === movie.id);

            if (index >= 0) {
                state.items.splice(index, 1);
            } else {
        
                state.items.push(movie);
            }
        },
    }
});

export const { addToFavorites } = favoriteSlice.actions;
export default favoriteSlice.reducer;