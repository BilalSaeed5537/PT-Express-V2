import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    isLanguageChanging: false,
    contactMessageSent: false,
  },
  reducers: {
    setIsLanguageChanging: (state, action) => {
      state.isLanguageChanging = action.payload;
    },
    setContactMessageSent: (state, action) => {
      state.contactMessageSent = action.payload;
    },
  },
});

export const { setIsLanguageChanging, setContactMessageSent } = uiSlice.actions;

export const selectIsLanguageChanging = (state) => state.ui.isLanguageChanging;
export const selectContactMessageSent = (state) => state.ui.contactMessageSent;

export default uiSlice.reducer;
