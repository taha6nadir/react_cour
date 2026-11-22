import { combineReducers } from "redux";
import { BudgetInitialState } from "./budget/BudgetReducer";
import { ExpenseInitialState } from "./expences/ExpenseReducer";

export const rootReducer=combineReducers(
    {
        Budget:BudgetInitialState,
        Expenses:ExpenseInitialState
    }
)