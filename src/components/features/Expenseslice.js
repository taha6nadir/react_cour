import { createSlice } from "@reduxjs/toolkit";

const expencesSlice=createSlice({
    name:'expences',

    initialState:{
        expences:[]
    },

    reducers:{
        addexpence:(state,action)=>{state.expences.push(action.payload)},
        deleteexpence:(state,action)=>{
            state.expences=state.expences.filter((expence)=>expence.id!==action.payload)
        }
    }
})

export const {addexpence,deleteexpence}=expencesSlice.actions

export default expencesSlice.reducer