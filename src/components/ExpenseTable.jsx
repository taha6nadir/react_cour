import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { deleteexpence } from "./features/Expenseslice";


export default function ExpenceTable() {
    const dispatch=useDispatch()
    const expences=useSelector((state)=>state.expences.expences)
  return (
    <div className="table-container">
      <table className="expenses-table">
        <thead>
          <tr>
            <th>Titre</th>
            <th>Montant</th>
            <th>Supprimer</th>
          </tr>
        </thead>
        <tbody>
            {expences.map((expence)=>(
                <tr key={expence.id}>
                    <td>{expence.titre}</td>
                    <td>{expence.montant}</td>
                    <td><button onClick={()=>dispatch(deleteexpence(expence.id))}>suprimer</button></td>
                </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
