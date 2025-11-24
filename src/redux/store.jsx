import { configureStore } from "@reduxjs/toolkit";
import todoSlice from './todoSlice'

const store = configureStore({
    reducer:{
        Todo:todoSlice
    }
})

export default store