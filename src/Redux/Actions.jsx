export const ADD_POTION = 'ADD_POTION';
export const DELETE_POTION = 'DELETE_POTION';
export const TOGGLE_FAVORITE = 'TOGGLE_FAVORITE';
export const SET_CATEGORY_FILTER = 'SET_CATEGORY_FILTER';
export const SET_SEARCH_TERM = 'SET_SEARCH_TERM';
export const SET_PRICE_ORDER = 'SET_PRICE_ORDER';
export const RESET_WORKSHOP = 'RESET_WORKSHOP';

export const addPotion = (potion) => ({
  type: ADD_POTION,
  payload: potion,
});

export const deletePotion = (id) => ({
  type: DELETE_POTION,
  payload: id,
});

export const toggleFavorite = (id) => ({
  type: TOGGLE_FAVORITE,
  payload: id,
});

export const setCategoryFilter = (category) => ({
  type: SET_CATEGORY_FILTER,
  payload: category,
});

export const setSearchTerm = (searchTerm) => ({
  type: SET_SEARCH_TERM,
  payload: searchTerm,
});

export const setPriceOrder = (order) => ({
  type: SET_PRICE_ORDER,
  payload: order,
});

export const resetWorkshop = () => ({
  type: RESET_WORKSHOP,
});
