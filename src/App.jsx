
import SummaryCards from "./components/SummaryCards";
import { Header } from "./components/Header";
import { BudgetForm } from "./components/BudgetForm";
import ExpenceForm from "./components/expenceForm";
import ExpenceTable from './components/ExpenseTable'
function App() {
  return (
    <div>
      <Header />
      <SummaryCards />
      <BudgetForm />
      <br /><br />
      <ExpenceForm />
      <br /><br />
      <ExpenceTable />
    </div>
  );
}
export default App;