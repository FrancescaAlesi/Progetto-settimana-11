import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router';
import { Row, Col, Card, Button } from 'react-bootstrap';
import { FaHeart } from 'react-icons/fa';
import { toggleLikeArtist } from '../redux/likedSlice';
import SongCard from '../components/SongCard';

export default function Preferiti() {
  const dispatch = useDispatch();
  const likedContent = useSelector((state) => state.liked.content);
  const likedArtists = useSelector((state) => state.liked.artists || []);

  const isEmpty = likedContent.length === 0 && likedArtists.length === 0;

  return (
    <div>
      <h2 className="mb-4 fw-bold">I tuoi preferiti</h2>

      {isEmpty ? (
        <p className="text-white-50">
          Nessun elemento tra i preferiti: tocca il cuore su un brano o su un artista per salvarlo.{' '}
          <Link to="/" className="text-white">
            Torna alla home
          </Link>
        </p>
      ) : (
        <>
          {likedArtists.length > 0 && (
            <section className="mb-5">
              <h3 className="h5 mb-3 fw-bold">Artisti</h3>
              <Row xs={2} sm={3} md={4} lg={5} className="g-3">
                {likedArtists.map((artist) => (
                  <Col key={artist.name}>
                    <Card className="bg-transparent border-0 text-white h-100 text-center p-3 favorite-artist-card">
                      <Link
                        to={`/artista/${encodeURIComponent(artist.name)}`}
                        className="text-decoration-none text-white"
                      >
                        <img
                          src={artist.picture}
                          alt={artist.name}
                          className="rounded-circle mx-auto mb-2 object-fit-cover favorite-artist-img"
                        />
                        <Card.Title className="fs-6 mb-2 text-truncate">
                          {artist.name}
                        </Card.Title>
                      </Link>
                      <Button
                        variant="link"
                        className="p-0 text-success text-decoration-none"
                        onClick={() => dispatch(toggleLikeArtist(artist))}
                        aria-label={`Rimuovi ${artist.name} dai preferiti`}
                      >
                        <FaHeart />
                      </Button>
                    </Card>
                  </Col>
                ))}
              </Row>
            </section>
          )}

          {likedContent.length > 0 && (
            <section>
              <h3 className="h5 mb-3 fw-bold">Brani</h3>
              <Row xs={1} sm={2} md={3} lg={4} className="g-4">
                {likedContent.map((song, idx) => (
                  <Col key={song.id}>
                    <SongCard song={song} queue={likedContent} index={idx} />
                  </Col>
                ))}
              </Row>
            </section>
          )}
        </>
      )}
    </div>
  );
}
