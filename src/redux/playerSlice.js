import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    queue: [],
    currentIndex: -1,
    isPlaying: false,
    repeat: false,
    shuffle: false,
};

function getRandomIndex(length, excludeIndex) {
  if (length <= 1) return 0;
  let next = excludeIndex;
  while (next === excludeIndex) {
    next = Math.floor(Math.random() * length);
  }
  return next;
}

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
            if (state.shuffle && state.queue.length > 1) {
                state.currentIndex = getRandomIndex(state.queue.length, state.currentIndex);
                state.isPlaying = true;
            } else if (state.currentIndex < state.queue.length - 1) {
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
            if (state.shuffle && state.queue.length > 1) {
                state.currentIndex = getRandomIndex(state.queue.length, state.currentIndex);
            } else if (state.currentIndex > 0) {
                state.currentIndex -= 1;
            } else if (state.repeat) {
                state.currentIndex = state.queue.length - 1;
            }
            state.isPlaying = true;
        },
        toggleRepeat: (state) => {
            state.repeat = !state.repeat;
        },
        toggleShuffle: (state) => {
            tate.shuffle = !state.shuffle;
        },
    },
});

export const { playQueue, togglePlay, setPlaying, nextTrack, prevTrack, toggleRepeat, toggleShuffle } = playerSlice.actions;

export const selectCurrentSong = (state) =>
    state.player.currentIndex >= 0
        ? state.player.queue[state.player.currentIndex] || null
        : null;

export default playerSlice.reducer;
