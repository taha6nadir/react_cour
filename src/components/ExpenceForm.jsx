import { useState } from "react";
import { useDispatch } from "react-redux";
import { addexpence } from "./features/Expenseslice";
import { useSelector } from "react-redux";

export default function ExpenceForm() {
    const dispatch=useDispatch()
    const expences=useSelector((state)=>state.expences.expences)
    const [titre, settitre] = useState("");
    const [montant, setmontant] = useState(0);
    function handelsubmit(e) {
      e.preventDefault()
      dispatch(addexpence({id:expences.length+1 ,titre:titre,montant:parseFloat(montant)}))
    }
    return (
      <form onSubmit={handelsubmit}>
        titre:
        <input
          type="text"
          name="titre"
          value={titre}
          onChange={(e) => settitre(e.target.value)}
        />
        montant
        <input
          type="number"
          name="montant"
          value={montant}
          onChange={(e) => setmontant(e.target.value)}
        />
        <button type="submit">add expences</button>
      </form>
    );
}
