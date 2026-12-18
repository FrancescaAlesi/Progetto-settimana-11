import { createSlice } from '@reduxjs/toolkit';

const likedSlice = createSlice({
    name: 'liked',
    initialState: {
        content: [],
        artists: [],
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
        toggleLikeArtist: (state, action) => {
            const artist = action.payload;
            if (!artist?.name) return;
            const exists = state.artists.some((item) => item.name === artist.name);
            if (exists) {
                state.artists = state.artists.filter((item) => item.name !== artist.name);
            } else {
                state.artists.push({
                    name: artist.name,
                    picture: artist.picture || '',
                });
            }
        },
    },
});

export const { toggleLike, toggleLikeArtist } = likedSlice.actions;
export default likedSlice.reducer;
