import { configureStore } from "@reduxjs/toolkit";
import MyClr from "./bgSlice"
const store=configureStore({
    reducer:{
        clr:MyClr
    }
})
export default store;