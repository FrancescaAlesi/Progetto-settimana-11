import { useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { Row, Col, Spinner, Alert, ButtonGroup, Button } from 'react-bootstrap';
import { searchSongs } from '../redux/searchSlice';
import SongCard from '../components/SongCard';

const SORT_OPTIONS = [
    { key: 'relevance', label: 'Rilevanza' },
    { key: 'title', label: 'Titolo' },
    { key: 'duration', label: 'Durata' },
];

export default function SearchResults() {
    const [searchParams] = useSearchParams();
    const q = searchParams.get('q') || '';
    const dispatch = useDispatch();
    const { results, status, error } = useSelector((state) => state.search);
    const [sortBy, setSortBy] = useState('relevance');

    useEffect(() => {
        if (!q.trim()) return;
        const promise = dispatch(searchSongs(q));
        return () => {
            promise.abort();
        };
    }, [q, dispatch]);

    const sortedResults = useMemo(() => {
        if (sortBy === 'title') {
            return results.toSorted((a, b) =>
                (a.title || '').localeCompare(b.title || '')
            );
        }
        if (sortBy === 'duration') {
            return results.toSorted((a, b) => (a.duration || 0) - (b.duration || 0));
        }
        return results;
    }, [results, sortBy]);
    
    return (
        <div>
            <h2 className="mb-3">Risultati per “{q}”</h2>

            {status === 'succeeded' && results.length > 0 && (
                <ButtonGroup size="sm" className="mb-4 sort-btn-group" aria-label="Ordina risultati">
                    {SORT_OPTIONS.map(({ key, label }) => (
                        <Button key={key} variant={sortBy === key ? 'secondary' : 'outline-secondary'} className={`sort-btn ${sortBy === key ? 'active text-white' : 'text-white-50'}`} onClick={() => setSortBy(key)}>
                            {label}
                        </Button>
                    ))}
                </ButtonGroup>
            )}

            {status === 'loading' && <Spinner animation="border" variant="light" />}
            {status === 'failed' && (
                <Alert variant="danger" role="alert">
                    Errore: {error}
                </Alert>
            )}

            {status === 'succeeded' && results.length === 0 && (
                <p className="text-white-50">Nessun brano trovato.</p>
            )}

            {status === 'succeeded' && sortedResults.length > 0 && (
                <Row xs={1} sm={2} md={3} lg={4} className="g-4">
                    {sortedResults.map((song, idx) => (
                        <Col key={song.id}>
                            <SongCard song={song} queue={sortedResults} index={idx} />
                        </Col>
                    ))}
                </Row>
            )}
        </div>
    );
}
