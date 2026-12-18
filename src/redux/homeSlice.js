import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { buildSearchUrl } from '../config';

export const fetchHomeSection = createAsyncThunk('home/fetchHomeSection', async ({ sectionKey, query }, { rejectWithValue }) => {
    try {
        const res = await fetch(buildSearchUrl(query));
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        return {
            sectionKey,
            songs: (data.data || []).slice(0, 4),
        };
    } catch (err) {
        return rejectWithValue(err.message);
    }
  }
);

const homeSlice = createSlice({
    name: 'home',
    initialState: {
        sections: {
            rock: [],
            pop: [],
            hiphop: [],
        },
        status: 'idle',
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchHomeSection.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(fetchHomeSection.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.sections[action.payload.sectionKey] = action.payload.songs;
            })
            .addCase(fetchHomeSection.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            });
    },
});

export default homeSlice.reducer;
