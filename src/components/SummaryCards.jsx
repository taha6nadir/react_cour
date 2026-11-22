import "./SummaryCards.css";

export default function SummaryCards() {
  return (
    <div class="wrapper">
      <div class="card budget">
        <span>💰 Budget</span>
        <span>0 DH</span>
      </div>
      <div class="card depenses">
        <span>💸 Dépenses</span>
        <span>0 DH</span>
      </div>
      <div class="card ecart">
        <span>⚖️ Écart</span>
        <span>0 DH</span>
      </div>
    </div>
  );
}
