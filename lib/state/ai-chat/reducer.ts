import { combineReducers } from 'redux';
import * as A from './action-types';

const history = (state = [], action) => {
  switch (action.type) {
    case A.ADD_CHAT_MESSAGE:
      return [...state, action.payload];
    default:
      return state;
  }
};

const settings = (state = {}, action) => {
  switch (action.type) {
    case A.UPDATE_CHAT_SETTINGS:
      return { ...state, ...action.payload };
    default:
      return state;
  }
};

export default combineReducers({
  history,
  settings,
});
