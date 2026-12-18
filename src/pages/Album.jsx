import { useParams, Link } from 'react-router';
import { useDispatch } from 'react-redux';
import { Row, Col, Spinner, Alert, Button } from 'react-bootstrap';
import { FaPlay } from 'react-icons/fa';
import { useGetAlbumByIdQuery } from '../redux/artistApi';
import { playQueue } from '../redux/playerSlice';
import SongCard from '../components/SongCard';

function formatTotalDuration(totalSeconds) {
  if (!Number.isFinite(totalSeconds) || totalSeconds <= 0) return '0:00';
  const mins = Math.floor(totalSeconds / 60);
  const secs = Math.floor(totalSeconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function formatReleaseDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('it-IT', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function Album() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { data: album, isLoading, isError, error } = useGetAlbumByIdQuery(id, {
    skip: !id,
  });

  if (isLoading) {
    return (
      <div className="py-4">
        <Spinner animation="border" variant="light" />
      </div>
    );
  }

  if (isError || !album) {
    return (
      <Alert variant="danger" role="alert">
        Errore nel caricamento dell&apos;album: {error?.status || 'Album non trovato'}
      </Alert>
    );
  }

  const tracks = (album.tracks?.data || []).map((track) => ({
    ...track,
    artist: track.artist || album.artist,
    album: {
      id: album.id,
      title: album.title,
      cover_small: album.cover_small,
      cover_medium: album.cover_medium,
      cover_big: album.cover_big,
    },
  }));

  const totalDuration = tracks.reduce((sum, t) => sum + (t.duration || 0), 0);

  return (
    <div>
      <div className="d-flex flex-column flex-md-row align-items-center align-items-md-end gap-4 mb-5">
        <img
          src={album.cover_big || album.cover_medium}
          alt={album.title}
          className="rounded shadow album-header-cover flex-shrink-0"
        />

        <div className="text-center text-md-start">
          <div className="small fw-bold text-uppercase text-white-50 mb-1">
            Album
          </div>
          <h1 className="display-5 fw-bold mb-2">{album.title}</h1>
          <p className="small text-white-50 mb-3">
            <Link
              to={`/artista/${encodeURIComponent(album.artist?.name || '')}`}
              className="text-white fw-semibold text-decoration-none artist-link"
            >
              {album.artist?.name}
            </Link>
            {album.release_date && ` • ${formatReleaseDate(album.release_date)}`}
            {` • ${tracks.length} ${tracks.length === 1 ? 'brano' : 'brani'}`}
            {` • ${formatTotalDuration(totalDuration)}`}
          </p>

          <Button
            variant="success"
            size="sm"
            className="d-inline-flex align-items-center gap-2 px-3 py-2 fw-semibold"
            onClick={() => dispatch(playQueue({ queue: tracks, startIndex: 0 }))}
            disabled={tracks.length === 0}
          >
            <FaPlay size={11} />
            Riproduci l&apos;album
          </Button>
        </div>
      </div>

      <Row xs={1} sm={2} md={3} lg={4} className="g-4">
        {tracks.map((song, idx) => (
          <Col key={song.id}>
            <SongCard song={song} queue={tracks} index={idx} />
          </Col>
        ))}
      </Row>
    </div>
  );
}
