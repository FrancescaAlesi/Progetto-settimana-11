import { configureStore } from '@reduxjs/toolkit';
import likedReducer from './likedSlice';
import searchReducer from './searchSlice';
import homeReducer from './homeSlice';
import playerReducer  from './playerSlice';
import recentReducer from './recentSlice';
import { artistApi } from './artistApi';
import { loadState, saveState } from './localStorage';

const preloadedState = loadState();

export const store = configureStore({
    reducer: {
        liked: likedReducer,
        search: searchReducer,
        home: homeReducer,
        player: playerReducer,
        recent: recentReducer,
        [artistApi.reducerPath]: artistApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(artistApi.middleware),
    preloadedState,
});

store.subscribe(() => {
  saveState(store.getState());
});