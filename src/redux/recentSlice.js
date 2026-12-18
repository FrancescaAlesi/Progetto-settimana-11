import { createSlice } from '@reduxjs/toolkit';
import { playQueue } from './playerSlice';

const MAX_RECENT = 4;

const recentSlice = createSlice({
    name: 'recent',
    initialState: {
        items: [],
    },
    reducers: {
        clearRecent: (state) => {
            state.items = [];
        },
    },
    extraReducers: (builder) => {
        builder.addCase(playQueue, (state, action) => {
            const { queue = [], startIndex = 0 } = action.payload;
            const song = queue[startIndex];
            if (!song || !song.id) return;
            const filtered = state.items.filter((item) => item.id !== song.id);
            state.items = [song, ...filtered].slice(0, MAX_RECENT);
        });
    },
});

export const { clearRecent } = recentSlice.actions;
export default recentSlice.reducer;
