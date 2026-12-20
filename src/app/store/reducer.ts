import { combineSlices } from '@reduxjs/toolkit';
import sharedSlice from './shared/slice';

const reducer = combineSlices({
  shared: sharedSlice.reducer,
});

export default reducer;
