import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios';



//api call - createAsyncThunk
const fetchRestaurent = createAsyncThunk('restaurentList,fetchRestaurent',()=>{
  
    //api call
   return axios.get('/restaurants.json').then(response=>response.data.restaurants)
 

})

const restaurentSlice = createSlice({

    name : 'restaurentList',
    initialState : {
        loading : false,
        allRestaurent : [],
        error : ''
    },

    extraReducers : (builder)=> {
        builder.addCase(fetchRestaurent.pending,(state,action)=>{
            state.loading = true
        })
        builder.addCase(fetchRestaurent.fulfilled,(state,action)=>{
            state.loading = false
            state.allRestaurent = action.payload
            state.error = ''
        })
        builder.addCase(fetchRestaurent.rejected,(state,action)=>{
            state.loading = false
            state.error = action.error.message
        })
        
    }
})


export default restaurentSlice.reducer
export {fetchRestaurent}