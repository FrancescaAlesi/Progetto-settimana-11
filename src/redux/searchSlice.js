import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { buildSearchUrl } from '../config';

export const searchSongs = createAsyncThunk('search/searchSongs', 
    async (query, { signal, rejectWithValue }) => {
        try {
            const res = await fetch(buildSearchUrl(query), { signal });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            return data.data || [];
        } catch (err) {
            if (err.name === 'AbortError') {
                return rejectWithValue('aborted');
            }
            return rejectWithValue(err.message);
        }
    }
);

const searchSlice = createSlice({
    name: 'search',
    initialState: {
        results: [],
        status: 'idle',
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(searchSongs.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(searchSongs.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.results = action.payload;
            })
            .addCase(searchSongs.rejected, (state, action) => {
                if (action.meta.aborted || action.payload === 'aborted') return;
                state.status = 'failed';
                state.error = action.payload || action.error?.message || 'Errore sconosciuto';
            });
    },
});

export default searchSlice.reducer;
