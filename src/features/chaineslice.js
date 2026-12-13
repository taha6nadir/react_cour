import { createSlice } from "@reduxjs/toolkit";

const chaineslice=createSlice({
    name:"chaine",

    initialState:{
        chaine:"aa"
    },
    
    reducers:{
        addchaine:(state)=>{state.chaine+=''},
        resetchain:(state)=>{state.chaine='aa'}
    }
})

export const { addchaine,resetchain } =chaineslice.actions

export default chaineslice.reducer

