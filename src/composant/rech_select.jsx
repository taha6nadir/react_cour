import { useState } from "react"

function Rech_Selecte(props){
    const [val,setval]=useState("")
    return(
        <select value={val} onChange={(e)=>props.hundlerselect(setval(e.target.value))} >
            <option value='legume'>legume</option>
            <option value='fruit'>fruit</option>
        </select>
    )
}
export default Rech_Selecte