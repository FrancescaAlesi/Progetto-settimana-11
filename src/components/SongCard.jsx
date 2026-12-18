import { Card, Button } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router';
import { toggleLike } from '../redux/likedSlice';
import { playQueue, selectCurrentSong } from '../redux/playerSlice';

export default function SongCard({ song, queue = [song], index = 0 }) {
    const dispatch = useDispatch();
    const likedContent = useSelector((state) => state.liked.content);
    const currentSong = useSelector(selectCurrentSong);

    const isLiked = likedContent.some((item) => item.id === song.id);
    const isCurrent = currentSong?.id === song.id;

    const handlePlay = () => {
        dispatch(playQueue({ queue, startIndex: index }));
    }

    return (
        <Card className={`bg-transparent border-0 text-white h-100 text-center song-card ${isCurrent ? 'song-card-active' : ''}`}>
            <div className="song-card-cover-wrapper" onClick={handlePlay} role="button" tabIndex={0}>
                <Card.Img variant="top" src={song.album?.cover_medium} alt={song.title} className="rounded" />
            </div>
            
            <Card.Body className="px-1 py-2">
                <Card.Title className="fs-6 mb-1 text-truncate song-card-title" onClick={handlePlay} role="button">
                    Track: &ldquo;{song.title}&rdquo;
                </Card.Title>
        
                <Card.Text className="small text-white-50 mb-0 text-truncate">
                    Artist:{' '}
                    <Link to={`/artista/${encodeURIComponent(song.artist?.name || '')}`} className="text-white-50 artist-link">
                        {song.artist?.name}
                    </Link>
                </Card.Text>
        
                <Card.Text className="small text-white-50 mb-2 text-truncate">
                    Album:{' '}
                    <Link   to={`/album/${song.album?.id}`} className="text-white-50 artist-link">
                        {song.album?.title}
                    </Link>
                </Card.Text>
                
                <Button variant="link" className={`p-0 text-decoration-none fs-5 ${isLiked ? 'text-success' : 'text-white-50'}`} onClick={() => dispatch(toggleLike(song))}
                aria-label={isLiked ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}>
                    {isLiked ? '♥' : '♡'}
                </Button>
            </Card.Body>
        </Card>
    );
}