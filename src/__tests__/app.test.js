import { describe, it, expect, beforeEach } from 'vitest';
import likedReducer, { toggleLike } from '../redux/likedSlice';
import playerReducer, { playQueue, nextTrack, prevTrack } from '../redux/playerSlice';
import recentReducer from '../redux/recentSlice';
import { loadState, saveState } from '../redux/localStorage';

const mockSong1 = { id: 1, title: 'Song One', artist: { name: 'Queen' }, duration: 180 };
const mockSong2 = { id: 2, title: 'Song Two', artist: { name: 'Pink Floyd' }, duration: 240 };

describe('likedSlice', () => {
  it('aggiunge e rimuove un brano dai preferiti', () => {
    let state = likedReducer(undefined, toggleLike(mockSong1));
    expect(state.content).toHaveLength(1);
    expect(state.content[0].id).toBe(1);

    state = likedReducer(state, toggleLike(mockSong1));
    expect(state.content).toHaveLength(0);
  });
});

describe('playerSlice e recentSlice', () => {
  it('gestisce la coda e aggiorna ascoltati di recente tramite extraReducers', () => {
    const action = playQueue({ queue: [mockSong1, mockSong2], startIndex: 0 });
    const playerState = playerReducer(undefined, action);
    const recentState = recentReducer(undefined, action);

    expect(playerState.isPlaying).toBe(true);
    expect(playerState.currentIndex).toBe(0);
    expect(recentState.items[0].id).toBe(mockSong1.id);

    const afterNext = playerReducer(playerState, nextTrack());
    expect(afterNext.currentIndex).toBe(1);

    const afterPrev = playerReducer(afterNext, prevTrack());
    expect(afterPrev.currentIndex).toBe(0);
  });
});

describe('persistenza localStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('salva e ricarica liked e recent', () => {
    saveState({
      liked: { content: [mockSong1] },
      recent: { items: [mockSong2] },
    });

    const loaded = loadState();
    expect(loaded.liked.content).toEqual([mockSong1]);
    expect(loaded.recent.items).toEqual([mockSong2]);
  });
});
