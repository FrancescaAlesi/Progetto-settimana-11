const STORAGE_KEY = 'spotify-w11d5';

export function loadState() {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (!serialized) return undefined;
    const parsed = JSON.parse(serialized);
    return {
      liked: {
        content: parsed.liked || [],
        artists: parsed.likedArtists || [],
      },
      recent: {
        items: parsed.recent || [],
      },
    };
  } catch (err) {
    console.warn('Errore nel caricamento da localStorage:', err);
    return undefined;
  }
}

export function saveState(state) {
  try {
    const toSave = {
      liked: state.liked.content,
      likedArtists: state.liked.artists,
      recent: state.recent.items,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch (err) {
    console.warn('Errore nel salvataggio in localStorage:', err);
  }
}
