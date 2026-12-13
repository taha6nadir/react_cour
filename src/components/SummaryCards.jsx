import "./SummaryCards.css";
import { useSelector } from "react-redux";

export default function SummaryCards() {
  const budget=useSelector((state)=>state.budget.budget)
  const expences=useSelector((state)=>state.expences.expences)
  const montantexpences=expences.reduce((sum,expence)=>{return sum+expence.montant},0)
  return (
    <div className="wrapper">
      <div className="card budget">
        <span>💰 Budget</span>
        <span>{budget} DH</span>
      </div>
      <div className="card depenses">
        <span>💸 Dépenses</span>
        <span>{montantexpences} DH</span>
      </div>
      <div className="card ecart">
        <span>⚖️ Écart</span>
        <span>{budget-montantexpences} DH</span>
      </div>
    </div>
  );
}
