import { configureStore } from "@reduxjs/toolkit";
import counterReducer from '../features/counterSlice'
import chaineReducer  from "../features/chaineslice"
import userReducer  from "../features/userslice";

const store=configureStore({
    reducer:{
        counter: counterReducer,
        chaine: chaineReducer,
        users:userReducer
    }
    }
)

export default store
