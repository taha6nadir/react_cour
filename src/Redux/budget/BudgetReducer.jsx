export const BudgetInitialState={
    budget:0
}

export function BudgetReducer(state=BudgetInitialState,action){
    switch(action.type){
        case "ADD_EXPENSES":
            return{
                ...state,
                budget:state.budget-action.payload.amount
            }
        default:
            return state
    }
}