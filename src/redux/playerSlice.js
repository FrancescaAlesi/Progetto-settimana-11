import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    queue: [],
    currentIndex: -1,
    isPlaying: false,
    repeat: false,
};

const playerSlice = createSlice({
    name: 'player',
    initialState,
    reducers: {
        playQueue: (state, action) => {
            const { queue = [], startIndex = 0 } = action.payload;
            if (queue.length === 0) return;
            state.queue = queue;
            state.currentIndex = Math.max(0, Math.min(startIndex, queue.length - 1));
            state.isPlaying = true;
        },
        togglePlay: (state) => {
            if (state.queue.length === 0) return;
            state.isPlaying = !state.isPlaying;
        },
        setPlaying: (state, action) => {
            state.isPlaying = action.payload;
        },
        nextTrack: (state) => {
            if (state.queue.length === 0) return;
            if (state.currentIndex < state.queue.length - 1) {
                state.currentIndex += 1;
                state.isPlaying = true;
            } else if (state.repeat) {
                state.currentIndex = 0;
                state.isPlaying = true;
            } else {
                state.isPlaying = false;
            }
        },
        prevTrack: (state) => {
            if (state.queue.length === 0) return;
            if (state.currentIndex > 0) {
                state.currentIndex -= 1;
            } else if (state.repeat) {
                state.currentIndex = state.queue.length - 1;
            }
            state.isPlaying = true;
        },
        toggleRepeat: (state) => {
            state.repeat = !state.repeat;
        },
    },
});

export const { playQueue, togglePlay, setPlaying, nextTrack, prevTrack, toggleRepeat,} = playerSlice.actions;

export const selectCurrentSong = (state) =>
    state.player.currentIndex >= 0
        ? state.player.queue[state.player.currentIndex] || null
        : null;

export default playerSlice.reducer;
