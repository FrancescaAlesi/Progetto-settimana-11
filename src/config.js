export const DEEZER_SEARCH_URL ='https://striveschool-api.herokuapp.com/api/deezer/search';

export function buildSearchUrl(query) {
    const params = new URLSearchParams({ q: query });
    return `${DEEZER_SEARCH_URL}?${params.toString()}`;
}
