import { useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { Row, Col, Spinner, Alert, Button } from 'react-bootstrap';
import { FaPlay, FaHeart, FaRegHeart } from 'react-icons/fa';
import { useGetArtistSongsQuery } from '../redux/artistApi';
import { playQueue } from '../redux/playerSlice';
import { toggleLikeArtist } from '../redux/likedSlice';
import SongCard from '../components/SongCard';

function formatTotalDuration(totalSeconds) {
  if (!Number.isFinite(totalSeconds) || totalSeconds <= 0) return '0:00';
  const mins = Math.floor(totalSeconds / 60);
  const secs = Math.floor(totalSeconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function Artist() {
  const { nome } = useParams();
  const dispatch = useDispatch();
  const decodedName = decodeURIComponent(nome || '');
  const likedArtists = useSelector((state) => state.liked.artists || []);

  const {
    data: songs = [],
    isLoading,
    isError,
    error,
  } = useGetArtistSongsQuery(decodedName, {
    skip: !decodedName.trim(),
  });

  if (isLoading) {
    return (
      <div className="py-4">
        <Spinner animation="border" variant="light" />
      </div>
    );
  }

  if (isError) {
    return (
      <Alert variant="danger" role="alert">
        Errore nel caricamento dell&apos;artista: {error?.status || 'Errore di rete'}
      </Alert>
    );
  }

  if (songs.length === 0) {
    return (
      <div>
        <h2 className="mb-4 fw-bold">{decodedName}</h2>
        <p className="text-white-50">Nessun brano trovato per questo artista.</p>
      </div>
    );
  }

  const artistImage =
    songs[0]?.artist?.picture_big ||
    songs[0]?.artist?.picture_medium ||
    songs[0]?.album?.cover_big ||
    songs[0]?.album?.cover_medium;

  const isArtistLiked = likedArtists.some((a) => a.name === decodedName);
  const totalDuration = songs.reduce((sum, s) => sum + (s.duration || 0), 0);

  return (
    <div>
      <div className="d-flex flex-column flex-md-row align-items-center align-items-md-end gap-4 mb-5">
        {artistImage && (
          <img
            src={artistImage}
            alt={decodedName}
            className="rounded-circle shadow album-header-cover flex-shrink-0"
          />
        )}

        <div className="text-center text-md-start">
          <div className="small fw-bold text-uppercase text-white-50 mb-1">
            Artista
          </div>

          <div className="d-flex align-items-center justify-content-center justify-content-md-start gap-3 mb-2">
            <h1 className="display-5 fw-bold mb-0">{decodedName}</h1>
            <Button
              variant="link"
              className={`p-0 text-decoration-none fs-3 ${
                isArtistLiked ? 'text-success' : 'text-white-50'
              }`}
              onClick={() =>
                dispatch(
                  toggleLikeArtist({
                    name: decodedName,
                    picture: artistImage,
                  })
                )
              }
              aria-label={
                isArtistLiked
                  ? 'Rimuovi artista dai preferiti'
                  : 'Aggiungi artista ai preferiti'
              }
            >
              {isArtistLiked ? <FaHeart /> : <FaRegHeart />}
            </Button>
          </div>

          <p className="small text-white-50 mb-3">
            {`${songs.length} ${songs.length === 1 ? 'brano' : 'brani'} • ${formatTotalDuration(totalDuration)}`}
          </p>

          <Button
            variant="success"
            size="sm"
            className="d-inline-flex align-items-center gap-2 px-3 py-2 fw-semibold"
            onClick={() => dispatch(playQueue({ queue: songs, startIndex: 0 }))}
          >
            <FaPlay size={11} />
            Riproduci
          </Button>
        </div>
      </div>

      <Row xs={1} sm={2} md={3} lg={4} className="g-4">
        {songs.map((song, idx) => (
          <Col key={song.id}>
            <SongCard song={song} queue={songs} index={idx} />
          </Col>
        ))}
      </Row>
    </div>
  );
}
