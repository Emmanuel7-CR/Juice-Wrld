import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { playerVariants } from '../animations/variants';

/**
 * Player
 * A fixed-bottom audio player bar.
 *
 * Props:
 *   track   {object|null} - { title, artist, src, cover } — pass null to hide
 *   onClose {function}    - Called when the user dismisses the player
 */
function Player({ track, onClose }) {
  const audioRef = useRef(null);
  const [playing, setPlaying]   = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  /* Reset + auto-play when a new track is loaded */
  useEffect(() => {
    if (!track) { setPlaying(false); setProgress(0); return; }
    setProgress(0);
    setPlaying(true);
  }, [track?.src]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    playing ? audio.play().catch(() => setPlaying(false)) : audio.pause();
  }, [playing]);

  function handleTimeUpdate() {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    setProgress((audio.currentTime / audio.duration) * 100);
  }

  function handleLoadedMetadata() {
    setDuration(audioRef.current?.duration || 0);
  }

  function handleSeek(e) {
    const audio = audioRef.current;
    if (!audio) return;
    const rect  = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    audio.currentTime = ratio * audio.duration;
  }

  function formatTime(seconds) {
    if (!seconds || isNaN(seconds)) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  const elapsed = duration ? (progress / 100) * duration : 0;

  return (
    <AnimatePresence>
      {track && (
        <motion.div
          className="player"
          variants={playerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <audio
            ref={audioRef}
            src={track.src}
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={() => setPlaying(false)}
          />

          <div className="player__info">
            {track.cover && (
              <img src={track.cover} alt="" className="player__cover" />
            )}
            <div className="player__meta">
              <span className="player__title">{track.title}</span>
              <span className="player__artist">{track.artist}</span>
            </div>
          </div>

          <div className="player__controls">
            <button
              className="player__btn player__btn--play"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause' : 'Play'}
            >
              {playing ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="6"  y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M5 3l14 9-14 9V3z" />
                </svg>
              )}
            </button>
          </div>

          <div className="player__progress-wrap">
            <span className="player__time">{formatTime(elapsed)}</span>
            <div
              className="player__progress"
              onClick={handleSeek}
              role="progressbar"
              aria-valuenow={Math.round(progress)}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="player__progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="player__time">{formatTime(duration)}</span>
          </div>

          <button
            className="player__btn player__btn--close"
            onClick={onClose}
            aria-label="Close player"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2"
                    strokeLinecap="round"/>
            </svg>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Player;
