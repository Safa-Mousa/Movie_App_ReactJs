import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getAllMovies } from "../../services/moviesapi";


export const moviesAction=createAsyncThunk("movies/getall",async(page=1)=>{
    const res =await getAllMovies(page)
    return res.data.results
})
const moviesSlice=createSlice({
    name:"movies",
    initialState:{
        movies:[],
        loading:false,
        error:null
    },
    extraReducers:(builder)=>{
        builder.addCase(moviesAction.pending,(state)=>{
            state.loading=true
        })
        builder.addCase(moviesAction.fulfilled,(state,action)=>{
            state.loading=false,
            state.movies=action.payload
        })
        builder.addCase(moviesAction.rejected,(state,action)=>{
            state.loading=false,
            state.error=action.error.message
        })


    }
})
export default moviesSlice.reducer