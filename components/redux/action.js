import { ADD_TO_CARD, REMOVE_FROM_CARD } from './constants';

export function addTOCard(item) {
  return {
    type: ADD_TO_CARD,
    data: item,
  };
}

export function removefromcard(itemName) {
  return {
    type: REMOVE_FROM_CARD,
    data: itemName,
  };
}
