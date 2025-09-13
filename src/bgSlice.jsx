import { createSlice } from "@reduxjs/toolkit";

const bgSlice=createSlice({
    name:"clr",
    initialState:{
        bgclr:[]
    },
    reducers:{
         ColorChange:(state,actions)=>{
            state.bgclr=actions.payload
         }
    }
})
export const {ColorChange}=bgSlice.actions;
export default bgSlice.reducer;