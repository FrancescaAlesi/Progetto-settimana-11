import { Card, Button } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { toggleLike } from '../redux/likedSlice';

export default function SongCard({ song }) {
    const dispatch = useDispatch();
    const likedContent = useSelector((state) => state.liked.content);
    const isLiked = likedContent.some((item) => item.id === song.id);

    return (
        <Card className="bg-transparent border-0 text-white h-100 text-center">
            <Card.Img variant="top" src={song.album?.cover_medium} alt={song.title} className="rounded" />
            <Card.Body className="px-1 py-2">
                <Card.Title className="fs-6 mb-1 text-truncate">
                    Track: &ldquo;{song.title}&rdquo;
                </Card.Title>
        
                <Card.Text className="small text-white-50 mb-0 text-truncate">
                    Artist: {song.artist?.name}
                </Card.Text>
        
                <Card.Text className="small text-white-50 mb-2 text-truncate">
                    Album: {song.album?.title}
                </Card.Text>
                
                <Button variant="link" className={`p-0 text-decoration-none fs-5 ${isLiked ? 'text-success' : 'text-white-50'}`} onClick={() => dispatch(toggleLike(song))}
                aria-label={isLiked ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}>
                    {isLiked ? '♥' : '♡'}
                </Button>
            </Card.Body>
        </Card>
    );
}
