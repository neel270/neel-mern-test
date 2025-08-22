import { createSlice } from '@reduxjs/toolkit';

/**
 * Initial Values of globally declared states in redux
 */
const initialState = {
  chat: {
    unreadCount: 0,
  },
};

/**
 * Slice for chat Info
 */

export const chatSlice = createSlice({
  name: 'chat',
  initialState: initialState,
  /**
   * Reducer functions
   */
  reducers: {
    updateChatData: (state, { payload }) => {
      state.chat.unreadCount = payload;
      return state;
    },
  },
});

export const { updateChatData } = chatSlice.actions;
export const chat = state => state.chat;
export default chatSlice.reducer;
