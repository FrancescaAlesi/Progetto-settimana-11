import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Row, Col, Spinner, Alert } from 'react-bootstrap';
import { fetchHomeSection } from '../redux/homeSlice';
import SongCard from '../components/SongCard';

const HOME_SECTIONS = [
    { key: 'rock', title: 'Rock Classics', query: 'queen' },
    { key: 'pop', title: 'Pop Culture', query: 'katy perry' },
    { key: 'hiphop', title: 'HipHop', query: 'eminem' },
];

export default function Home() {
    const dispatch = useDispatch();
    const { sections, status, error } = useSelector((state) => state.home);
    const recentItems = useSelector((state) => state.recent.items);

    useEffect(() => {
        HOME_SECTIONS.forEach(({ key, query }) => {
            if (sections[key].length === 0) {
                dispatch(fetchHomeSection({ sectionKey: key, query }));
            }
        });
    }, [dispatch, sections]);

    return (
        <div>
            {status === 'loading' && (
                <div className="mb-3">
                    <Spinner animation="border" variant="light" size="sm" />
                </div>
            )}

            {status === 'failed' && (
                <Alert variant="danger" role="alert">
                    Errore: {error}
                </Alert>
            )}

            {recentItems.length > 0 && (
                <section className="mb-5">
                    <h2 className="mb-3 fw-bold">Ascoltati di recente</h2>
                    <Row xs={1} sm={2} md={3} lg={4} className="g-4">
                        {recentItems.map((song, idx) => (
                            <Col key={song.id}>
                                <SongCard song={song} queue={recentItems} index={idx} />
                            </Col>
                        ))}
                    </Row>
                </section>
            )}

            {HOME_SECTIONS.map(({ key, title }) => (
                <section key={key} className="mb-5">
                    <h2 className="mb-3 fw-bold">{title}</h2>
                    <Row xs={1} sm={2} md={3} lg={4} className="g-4">
                        {sections[key].map((song) => (
                            <Col key={song.id}>
                                <SongCard song={song} />
                            </Col>
                        ))}
                    </Row>
                </section>
            ))}
        </div>
    );
}
