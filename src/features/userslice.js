import { createSlice } from "@reduxjs/toolkit";

const userslice=createSlice({
    name:"users",

    initialState:{
        users:[]
    },

    reducers:{
        adduser:(state,action)=>{state.users.push(action.payload)},
        deleteuser:(state,action)=>{state.users=state.users.filter((user)=>user.id!==action.payload)}
    }
})

export const { adduser,deleteuser }=userslice.actions

export default userslice.reducer