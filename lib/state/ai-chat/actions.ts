import * as A from './action-types';

export const addChatMessage = (message) => ({
  type: A.ADD_CHAT_MESSAGE,
  payload: message,
});

export const updateChatSettings = (settings) => ({
  type: A.UPDATE_CHAT_SETTINGS,
  payload: settings,
});
