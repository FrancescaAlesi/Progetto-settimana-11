import { useEffect } from 'react';
import { useSearchParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { Row, Col, Spinner, Alert } from 'react-bootstrap';
import { searchSongs } from '../redux/searchSlice';
import SongCard from '../components/SongCard';

export default function SearchResults() {
    const [searchParams] = useSearchParams();
    const q = searchParams.get('q') || '';
    const dispatch = useDispatch();
    const { results, status, error } = useSelector((state) => state.search);

    useEffect(() => {
        if (!q.trim()) return;
        const promise = dispatch(searchSongs(q));
        return () => {
            promise.abort();
        };
    }, [q, dispatch]);

    return (
        <div>
            <h2 className="mb-4">Risultati per “{q}”</h2>

            {status === 'loading' && <Spinner animation="border" variant="light" />}
            {status === 'failed' && (
                <Alert variant="danger" role="alert">
                    Errore: {error}
                </Alert>
            )}

            {status === 'succeeded' && results.length === 0 && (
                <p className="text-white-50">Nessun brano trovato.</p>
            )}

            {status === 'succeeded' && results.length > 0 && (
                <Row xs={1} sm={2} md={3} lg={4} className="g-4">
                    {results.map((song) => (
                        <Col key={song.id}>
                            <SongCard song={song} />
                        </Col>
                    ))}
                </Row>
            )}
        </div>
    );
}
