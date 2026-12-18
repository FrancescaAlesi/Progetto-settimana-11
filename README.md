# 🎵 Spotify Clone (React + Redux Toolkit)

Un'applicazione web moderna ispirata a **Spotify**, sviluppata con **React**, **Redux Toolkit**, **RTK Query**, **React Router** e **React Bootstrap**. L'app si integra con le API di **Deezer** (via proxy StriveSchool) per offrire ricerca in tempo reale, riproduzione di anteprime audio da 30 secondi, gestione di una coda dinamica, salvataggio dei preferiti e persistenza locale dei dati.


## ✨ Funzionalità principali

### 🎧 Player audio completo e persistente

* **Barra di riproduzione fissa in basso** sempre accessibile durante la navigazione.
* **Controlli completi**: Play/Pausa, brano precedente/successivo, **Shuffle** (riproduzione casuale) e **Repeat** (ripetizione brano/coda).
* **Barra di avanzamento interattiva (seek)**: clicca in qualsiasi punto della progress bar per saltare al minuto desiderato.
* **Controllo del volume**: slider dedicato con pulsante Mute/Unmute che ricorda l'ultimo livello di volume impostato.
* **Azioni rapide**: aggiunta/rimozione diretta del brano in riproduzione ai preferiti e link rapido alla pagina dell'artista.

### 🏠 Home Page dinamica

* Sezioni tematiche precaricate automaticamente tramite `createAsyncThunk`:
  * **Rock Classics** (`queen`)
  * **Pop Culture** (`katy perry`)
  * **HipHop** (`eminem`)
* **Sezione "Ascoltati di recente"**: mostra fino agli ultimi 4 brani riprodotti, aggiornata automaticamente tramite `extraReducers` ogni volta che viene avviata una coda (`playQueue`).

### 🔍 Ricerca avanzata con ordinamento

* Barra di ricerca nella sidebar con validazione minima di **3 caratteri**.
* **Annullamento automatico delle richieste (`abort()`)**: se l'utente effettua una nuova ricerca prima che la precedente sia terminata, la chiamata in corso viene interrotta per evitare race condition.
* **Ordinamento dei risultati**: filtra i brani trovati per **Rilevanza**, **Titolo** (ordine alfabetico) o **Durata** utilizzando `Array.prototype.toSorted()` e `useMemo`.

### 🎤 Pagine Artista e Album (RTK Query)

* **Pagina Artista (`/artista/:nome`)**: mostra immagine, numero totale di brani, durata complessiva, pulsante per avviare l'intera discografia trovata e possibilità di salvare l'**artista tra i preferiti**.
* **Pagina Album (`/album/:id`)**: visualizza copertina, data di rilascio formattata in italiano (`it-IT`), conteggio tracce, durata totale e riproduzione dell'intero album.
* Caching e gestione degli stati di caricamento/errore gestiti automaticamente tramite **RTK Query** (`artistApi`).

### ❤️ Preferiti e Persistenza in `localStorage`

* Gestione unificata di **brani preferiti** e **artisti preferiti**.
* **Badge dinamico** nella sidebar che mostra il numero totale di elementi salvati.
* **Persistenza automatica**: lo stato di `liked` e `recent` viene salvato e ripristinato da `localStorage` sotto la chiave `spotify-w11d5`.

### 🌗 Tema Chiaro / Scuro

* Toggle nella barra superiore (`TopLinks`) gestito tramite **React Context** (`ThemeContext`).
* Applica dinamicamente l'attributo `data-bs-theme` (`dark` o `light`) sul tag `<html>`.
* Preferenza salvata in `localStorage` (`spotify-w11d5-theme`).


## 🛠️ Stack Tecnologico

| Tecnologia | Utilizzo |
| :--- | :--- |
| **React** | Libreria UI e gestione dei componenti |
| **Redux Toolkit** | State management globale (`liked`, `player`, `recent`, `home`, `search`) |
| **RTK Query** | Fetching e caching per pagine Artista e Album |
| **React Router** | Routing client-side con layout annidato e pagina 404 |
| **React Bootstrap & Bootstrap 5** | Griglia responsive, componenti UI e theming (`data-bs-theme`) |
| **React Icons** | Set di icone (Font Awesome) |
| **Vitest** | Unit test per reducer, `extraReducers` e persistenza `localStorage` |


## 📂 Struttura del progetto

```text
src/
├── components/
│   ├── Layout.jsx
│   ├── Player.jsx
│   ├── Sidebar.jsx
│   ├── SongCard.jsx
│   └── TopLinks.jsx
├── context/
│   └── ThemeContext.jsx
├── pages/
│   ├── Album.jsx
│   ├── Artist.jsx
│   ├── Home.jsx
│   ├── NotFound.jsx
│   ├── Preferiti.jsx
│   └── SearchResults.jsx
├── redux/
│   ├── artistApi.js
│   ├── homeSlice.js
│   ├── likedSlice.js
│   ├── localStorage.js
│   ├── playerSlice.js
│   ├── recentSlice.js
│   ├── searchSlice.js
│   └── store.js
├── tests/
│   └── app.test.js
├── App.jsx
├── config.js
├── index.css
└── main.jsx
```

## 🗺️ Rotte dell'applicazione

| Percorso | Componente | Descrizione |
| :--- | :--- | :--- |
| `/` | `Home` | Sezioni musicali e cronologia ascolti recenti |
| `/search?q=...` | `SearchResults` | Risultati di ricerca con filtri di ordinamento |
| `/preferiti` | `Preferiti` | Artisti e brani salvati dall'utente |
| `/artista/:nome` | `Artist` | Pagina dedicata all'artista selezionato |
| `/album/:id` | `Album` | Pagina dedicata all'album selezionato |
| `*` | `NotFound` | Pagina 404 per indirizzi non validi |


## 🌐 API utilizzate

L'app utilizza l'endpoint proxy Deezer fornito da StriveSchool:

* **Base URL**: `https://striveschool-api.herokuapp.com/api/deezer/`
* **Ricerca brani / artista**: `GET /search?q={query}`
* **Dettaglio album**: `GET /album/{id}`

## 🧪 Copertura dei Test

Il file `app.test.js` verifica:

* **`likedSlice`**: aggiunta e rimozione corretta di un brano dai preferiti.
* **`playerSlice` & `recentSlice`**: avviamento della coda (`playQueue`), avanzamento/retrocessione (`nextTrack`, `prevTrack`) e aggiornamento automatico della cronologia tramite `extraReducers`.
* **`localStorage`**: salvataggio e caricamento corretto degli stati `liked` e `recent`.