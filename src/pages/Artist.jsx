import { useParams } from 'react-router';
import { Row, Col, Spinner, Alert } from 'react-bootstrap';
import { useGetArtistSongsQuery } from '../redux/artistApi';
import SongCard from '../components/SongCard';

export default function Artist() {
    const { nome } = useParams();
    const decodedName = decodeURIComponent(nome || '');
    const { data: songs = [], isLoading, isError, error } = useGetArtistSongsQuery(decodedName, {
        skip: !decodedName.trim(),
    });

    return (
        <div>
            <h2 className='mb-4 fw-bold'>{decodedName}</h2>

            {isLoading && <Spinner animation='border' variant='light' />}
            {isError && (
                <Alert variant='danger' role='alert'>
                    Errore nel caricamento dell&apos;artista: {error?.status || 'Errore di rete'}
                </Alert>
            )}

            {!isLoading && !isError && songs.length === 0 && (
                <p className='text-white-50'>Nessun brano trovato per quasto artista.</p>
            )}

            {!isLoading && !isError && songs.length > 0 && (
                <Row xs={1} sm={2} md={3} lg={4} className='g-4'>
                    {songs.map((song, idx) => (
                        <Col key={song.id}>
                            <SongCard song={song} queue={songs} index={idx} />
                        </Col>
                    ))}
                </Row>
            )}
        </div>
    )
}