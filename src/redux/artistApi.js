import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const artistApi = createApi({
    reducerPath: 'artistApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://striveschool-api.herokuapp.com/api/deezer/',
     }),
    endpoints: (builder) => ({
        getArtistSongs: builder.query({
            query: (artistName) => `search?q=${encodeURIComponent(artistName)}`,
            transformResponse: (response) => response?.data || [],
        }),
        getAlbumById: builder.query({
            query: (albumId) => `album/${albumId}`,
        }),
    }),
});

export const { useGetArtistSongsQuery, useGetAlbumByIdQuery } = artistApi;
