import { useState } from "react"
import { useDispatch } from "react-redux"
import { addbudget } from "./features/budgetslice"

export function BudgetForm(){
    const dispatch=useDispatch()
    const [budget,setbudget]=useState(0)
    function Enregistrer(e){
        e.preventDefault()
        dispatch(addbudget(budget))
    }
    return(
        <div>
            <form onSubmit={Enregistrer}>
                <input type="number" value={budget} onChange={(e)=>setbudget(e.target.value)} />
                <button type="submit">ajouter budger</button>
            </form>
        </div>
    )
}