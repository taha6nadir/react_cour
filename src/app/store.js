import { configureStore } from "@reduxjs/toolkit";
import budgetReducer from '../components/features/budgetslice'
import ExpencesReducer from '../components/features/Expenseslice'

const store=configureStore({
    reducer:{
        budget:budgetReducer,
        expences:ExpencesReducer
    }
})

export default store
