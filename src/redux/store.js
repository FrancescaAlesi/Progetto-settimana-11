import { configureStore } from '@reduxjs/toolkit';
import likedReducer from './likedSlice';
import searchReducer from './searchSlice';
import homeReducer from './homeSlice';

export const store = configureStore({
    reducer: {
        liked: likedReducer,
        search: searchReducer,
        home: homeReducer,
    },
});
