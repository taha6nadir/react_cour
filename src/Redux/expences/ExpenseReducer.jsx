export const ExpenseInitialState={
    expenses:[]
}
export function ExpenseReducer(state=ExpenseInitialState,action){
    switch(action.type){
        case "ADD_EXPENSES":
            return{
                ...state,
                expenses:[...state.expenses,action.payload]
            }
        default:
            return state
    }
}
