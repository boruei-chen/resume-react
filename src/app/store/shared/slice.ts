import { createSlice } from '@reduxjs/toolkit';
import type { SharedState, SetHeaderStateAction, SetMainPageStateAction } from './types';

const initialState: SharedState = {
  header: {
    info: null,
    fixed: false,
    fixedVisible: false,
    fixedTransition: false,
    activeNav: null,
    menuVisible: false,
  },
  mainPage: {
    sectionInfoList: [],
  },
};

const sharedSlice = createSlice({
  name: 'shared',
  initialState,
  reducers: {
    setHeaderState: (state, action: SetHeaderStateAction) => {
      state.header = { ...state.header, ...action.payload };
    },
    setMainPageState: (state, action: SetMainPageStateAction) => {
      state.mainPage = { ...state.mainPage, ...action.payload };
    },
  },
});

export default sharedSlice;
