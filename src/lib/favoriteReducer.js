export const initialFavoriteState = { items: [] };

export function favoriteReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      if (state.items.includes(action.yarnId)) {
        return state;
      }
      return { items: [...state.items, action.yarnId] };
    }
    
    case 'REMOVE_ITEM': {
      return { items: state.items.filter(el => el !== action.yarnId) };
    }

    case 'CLEAR_FAVORITE': {
      return { items: [] };
    }

    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}