import { ADD_POTION } from "./Actions";
import { DELETE_POTION } from "./Actions";
const initialState = {
  potions: [
    {
      id: 1,
      name: "Potion de Soin Mineur",
      category: "soin",
      rarity: "commune",
      price: 50,
      favorite: true,
    },
    {
      id: 2,
      name: "Élixir de Vision Arcane",
      category: "magie",
      rarity: "rare",
      price: 180,
      favorite: false,
    },
    {
      id: 3,
      name: "Bouclier d'Astralée",
      category: "protection",
      rarity: "legendaire",
      price: 420,
      favorite: true,
    },
  ],
};
function reducer(state=initialState,action){
  switch(action.type){
    case ADD_POTION:
      return  ({potions:[...state.potions,action.payload]})
    case DELETE_POTION:
      return({potions:state.potions.filter((potion)=>potion.id!==action.payload)})
    default:
      return state;
  }

}
export default reducer