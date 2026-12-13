import { createSlice } from "@reduxjs/toolkit";

const budgetSlice=createSlice({
    name:'budgets',

    initialState:{
        budget:0
    },

    reducers:{
        addbudget:(state,action)=>{state.budget=state.budget+parseInt(action.payload) }
    }
})

export const {addbudget}=budgetSlice.actions

export default budgetSlice.reducer