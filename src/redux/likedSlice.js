import { createSlice } from '@reduxjs/toolkit';

const likedSlice = createSlice({
    name: 'liked',
    initialState: {
        content: [],
    },
    reducers: {
        toggleLike: (state, action) => {
            const song = action.payload;
            const exists = state.content.some((item) => item.id === song.id);
            if (exists) {
                state.content = state.content.filter((item) => item.id !== song.id);
            } else {
                state.content.push(song);
            }
        },
    },
});

export const { toggleLike } = likedSlice.actions;
export default likedSlice.reducer;
