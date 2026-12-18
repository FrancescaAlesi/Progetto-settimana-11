import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router";
import { Row, Col, Button, ProgressBar, Form } from "react-bootstrap";
import {
  FaPlay,
  FaPause,
  FaStepBackward,
  FaStepForward,
  FaRedo,
  FaRandom,
  FaHeart,
  FaRegHeart,
  FaVolumeUp,
  FaVolumeDown,
  FaVolumeMute,
} from "react-icons/fa";
import {
  nextTrack,
  prevTrack,
  togglePlay,
  toggleRepeat,
  setPlaying,
  selectCurrentSong,
} from "../redux/playerSlice";
import { toggleLike } from "../redux/likedSlice";

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export default function Player() {
  const dispatch = useDispatch();
  const audioRef = useRef(null);
  const { isPlaying, repeat } = useSelector((state) => state.player);
  const likedContent = useSelector((state) => state.liked.content);
  const currentSong = useSelector(selectCurrentSong);

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [prevVolume, setPrevVolume] = useState(0.7);
  const [shuffle, setShuffle] = useState(false);

  const isLiked = currentSong
    ? likedContent.some((item) => item.id === currentSong.id)
    : false;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong?.preview) return;

    if (isPlaying) {
      audio.play().catch(() => {
        dispatch(setPlaying(false));
      });
    } else {
      audio.pause();
    }
  }, [currentSong, isPlaying, dispatch]);

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(
      0,
      Math.min(1, (e.clientX - rect.left) / rect.width),
    );
    audio.currentTime = ratio * duration;
    setCurrentTime(audio.currentTime);
  };

  const handleToggleMute = () => {
    if (volume > 0) {
      setPrevVolume(volume);
      setVolume(0);
    } else {
      setVolume(prevVolume > 0 ? prevVolume : 0.7);
    }
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <footer className="player-bar fixed-bottom bg-dark text-white border-top border-secondary px-3 py-2">
      <audio
        ref={audioRef}
        src={currentSong?.preview || undefined}
        loop={repeat}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onEnded={() => dispatch(nextTrack())}
      />

      <Row className="align-items-center g-2 h-100">
        <Col xs={6} md={4} className="d-flex align-items-center gap-2 min-w-0">
          {currentSong ? (
            <>
              <img
                src={
                  currentSong.album?.cover_medium ||
                  currentSong.album?.cover_small
                }
                alt={currentSong.title}
                width={52}
                height={52}
                className="rounded object-fit-cover flex-shrink-0 shadow-sm"
              />
              <div className="min-w-0">
                <div className="small fw-semibold text-truncate">
                  {currentSong.title}
                </div>
                <Link
                  to={`/artista/${encodeURIComponent(currentSong.artist?.name || "")}`}
                  className="text-white-50 text-truncate d-block text-decoration-none small"
                >
                  {currentSong.artist?.name}
                </Link>
              </div>
              <Button
                variant="link"
                className={`p-0 ms-1 text-decoration-none ${
                  isLiked ? "text-success" : "text-white-50"
                }`}
                onClick={() => dispatch(toggleLike(currentSong))}
                aria-label={
                  isLiked ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"
                }
              >
                {isLiked ? <FaHeart size={15} /> : <FaRegHeart size={15} />}
              </Button>
            </>
          ) : (
            <small className="text-white-50">Nessun brano selezionato</small>
          )}
        </Col>

        <Col xs={6} md={4} className="d-flex flex-column align-items-center">
          <div className="d-flex align-items-center gap-3 mb-1">
            <Button
              variant="link"
              className={`p-0 ${shuffle ? "text-success" : "text-white-50"}`}
              onClick={() => setShuffle((prev) => !prev)}
              aria-label="Riproduzione casuale"
            >
              <FaRandom size={14} />
            </Button>

            <Button
              variant="link"
              className="text-white-50 p-0"
              onClick={() => dispatch(prevTrack())}
              disabled={!currentSong}
              aria-label="Brano precedente"
            >
              <FaStepBackward size={15} />
            </Button>

            <Button
              variant="light"
              size="sm"
              className="rounded-circle d-flex align-items-center justify-content-center p-0 player-play-btn"
              onClick={() => dispatch(togglePlay())}
              disabled={!currentSong}
              aria-label={isPlaying ? "Pausa" : "Riproduci"}
            >
              {isPlaying ? (
                <FaPause size={12} />
              ) : (
                <FaPlay size={12} className="ms-1" />
              )}
            </Button>

            <Button
              variant="link"
              className="text-white-50 p-0"
              onClick={() => dispatch(nextTrack())}
              disabled={!currentSong}
              aria-label="Brano successivo"
            >
              <FaStepForward size={15} />
            </Button>

            <Button
              variant="link"
              className={`p-0 ${repeat ? "text-success" : "text-white-50"}`}
              onClick={() => dispatch(toggleRepeat())}
              aria-label="Ripeti"
            >
              <FaRedo size={14} />
            </Button>
          </div>

          <div className="d-flex align-items-center gap-2 w-100">
            <small className="text-white-50">{formatTime(currentTime)}</small>
            <div
              className="flex-grow-1"
              onClick={handleSeek}
              role="slider"
              aria-label="Avanzamento brano"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(currentTime)}
              tabIndex={0}
            >
              <ProgressBar
                now={progressPercent}
                variant="success"
                className="bg-secondary player-progress"
              />
            </div>
            <small className="text-white-50">{formatTime(duration)}</small>
          </div>
        </Col>

        <Col
          md={4}
          className="d-none d-md-flex align-items-center justify-content-end gap-2"
        >
          <Button
            variant="link"
            className="text-white-50 p-0"
            onClick={handleToggleMute}
            aria-label={volume === 0 ? "Riattiva audio" : "Disattiva audio"}
          >
            {volume === 0 ? (
              <FaVolumeMute size={16} />
            ) : volume < 0.5 ? (
              <FaVolumeDown size={16} />
            ) : (
              <FaVolumeUp size={16} />
            )}
          </Button>
          <Form.Range
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="player-volume-slider"
            aria-label="Volume"
          />
        </Col>
      </Row>
    </footer>
  );
}
