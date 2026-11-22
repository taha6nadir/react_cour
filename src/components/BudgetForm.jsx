import { useState } from "react"

export function BudgetForm(){
    const [budget,setbudget]=useState(0)
    function Enregistrer(){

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