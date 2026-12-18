import { useSelector } from 'react-redux';
import { Link } from 'react-router';
import { Row, Col } from 'react-bootstrap';
import SongCard from '../components/SongCard';

export default function Preferiti() {
    const likedContent = useSelector((state) => state.liked.content);

    return (
        <div>
            <h2 className="mb-4">I tuoi preferiti</h2>

            {likedContent.length === 0 ? (
                <p className="text-white-50">
                    Nessun brano tra i preferiti: tocca il cuore sotto un brano per salvarlo.{' '}
                    <Link to="/" className="text-white">
                        Torna alla home
                    </Link>
                </p>
            ) : (
                <Row xs={1} sm={2} md={3} lg={4} className="g-4">
                    {likedContent.map((song, idx) => (
                        <Col key={song.id}>
                            <SongCard song={song} queue={likedContent} index={idx} />
                        </Col>
                    ))}
                </Row>
            )}
        </div>
    );
}
