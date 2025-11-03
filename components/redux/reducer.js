import { ADD_TO_CARD, REMOVE_FROM_CARD } from './constants';

const initialState = [];

export const reducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_TO_CARD:
            return [
                ...state,
                action.data
            ]
        case REMOVE_FROM_CARD:
            let result =state.filter(item=>{
                return item.name!=action.data
            })
            return [
                ...result,
             
            ]
        default:
            return state
    }
}
