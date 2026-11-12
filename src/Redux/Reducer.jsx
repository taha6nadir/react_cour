import {
  ADD_POTION,
  DELETE_POTION,
  RESET_WORKSHOP,
  SET_CATEGORY_FILTER,
  SET_PRICE_ORDER,
  SET_SEARCH_TERM,
  TOGGLE_FAVORITE,
} from './Actions';

export const initialState = {
  potions: [
    {
      id: 1,
      name: 'Potion de Soin Mineur',
      category: 'soin',
      rarity: 'commune',
      price: 50,
      favorite: true,
    },
    {
      id: 2,
      name: 'Élixir de Vision Arcane',
      category: 'magie',
      rarity: 'rare',
      price: 180,
      favorite: false,
    },
    {
      id: 3,
      name: "Bouclier d'Astralée",
      category: 'protection',
      rarity: 'legendaire',
      price: 420,
      favorite: true,
    },
  ],
  ingredients: [
    { id: 1, name: 'Poussière d’étoile', quantity: 12 },
    { id: 2, name: 'Feuilles de mandragore', quantity: 8 },
    { id: 3, name: 'Cristal lunaire', quantity: 5 },
  ],
  categoryFilter: 'all',
  searchTerm: '',
  priceOrder: 'default',
  resetVersion: 0,
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case ADD_POTION:
      return {
        ...state,
        potions: [...state.potions, action.payload],
      };
    case DELETE_POTION:
      return {
        ...state,
        potions: state.potions.filter((potion) => potion.id !== action.payload),
      };
    case TOGGLE_FAVORITE:
      return {
        ...state,
        potions: state.potions.map((potion) =>
          potion.id === action.payload
            ? { ...potion, favorite: !potion.favorite }
            : potion
        ),
      };
    case SET_CATEGORY_FILTER:
      return { ...state, categoryFilter: action.payload };
    case SET_SEARCH_TERM:
      return { ...state, searchTerm: action.payload };
    case SET_PRICE_ORDER:
      return { ...state, priceOrder: action.payload };
    case RESET_WORKSHOP:
      return { ...initialState, resetVersion: state.resetVersion + 1 };
    default:
      return state;
  }
}

export default reducer;
