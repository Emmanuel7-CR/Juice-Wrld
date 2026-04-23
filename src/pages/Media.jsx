import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Section from '../components/Section';

/* ── Static media data ──────────────────────────────────── */
const videos = [
  {
    id: 'lucid-dreams',
    title: 'Lucid Dreams',
    year: 2018,
    youtubeId: 'mzB1VGEGcSU',
    description: 'The breakout single that launched Juice WRLD into the mainstream, peaking at #2 on the Billboard Hot 100.',
    accentColor: '#e05c5c',
  },
  {
    id: 'all-girls',
    title: 'All Girls Are the Same',
    year: 2018,
    youtubeId: 'h3EJICKwITw',
    description: 'The debut single from Goodbye & Good Riddance — raw, emotional, and instantly iconic.',
    accentColor: '#a259ff',
  },
  {
    id: 'robbery',
    title: 'Robbery',
    year: 2019,
    youtubeId: 'iI34LYmJ1Fs',
    description: 'A fan-favourite from Death Race for Love — Juice at his most vulnerable and poetic.',
    accentColor: '#d4a017',
  },
  {
    id: 'wishing-well',
    title: 'Wishing Well',
    year: 2020,
    youtubeId: 'C5i-UnuUKUI',
    description: 'The lead posthumous single from Legends Never Die, showcasing Juice\'s timeless energy.',
    accentColor: '#5b8fff',
  },
  {
    id: 'come-and-go',
    title: 'Come & Go',
    year: 2020,
    youtubeId: 'Dxm3cHrKcbA',
    description: 'A collaboration with Marshmello from Legends Never Die that became one of his biggest posthumous hits.',
    accentColor: '#4ecdc4',
  },
  {
    id: 'already-dead',
    title: 'Already Dead',
    year: 2021,
    youtubeId: 'f74GYIVMk3I',
    description: 'A standout from Fighting Demons — haunting, introspective, and one of his most emotionally resonant recordings.',
    accentColor: '#ff6b9d',
  },
];

/* ── Animation variants ─────────────────────────────────── */
const pageHeader = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

const modalBackdrop = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit:    { opacity: 0, transition: { duration: 0.25 } },
};

const modalPanel = {
  hidden:  { opacity: 0, scale: 0.94, y: 20 },
  visible: { opacity: 1, scale: 1,    y: 0,  transition: { duration: 0.35, ease: 'easeOut' } },
  exit:    { opacity: 0, scale: 0.96, y: 10, transition: { duration: 0.25, ease: 'easeIn'  } },
};

/* ── Component ──────────────────────────────────────────── */
function Media() {
  const [activeVideo, setActiveVideo] = useState(null);

  function openVideo(video) { setActiveVideo(video); }
  function closeVideo()     { setActiveVideo(null);  }

  return (
    <main className="page media-page">

      {/* ── Page header ──────────────────────────────────── */}
      <motion.div
        className="page-header"
        initial="hidden"
        animate="visible"
        variants={pageHeader}
      >
        <span className="page-header__kicker">Visuals & Videos</span>
        <h1 className="page-header__title">MEDIA</h1>
        <p className="page-header__sub">
          Official music videos, fan-favourite visuals, and live moments.
        </p>
      </motion.div>

      {/* ── Video grid ───────────────────────────────────── */}
      <Section className="media-section">
        <div className="media-grid">
          {videos.map((video, i) => (
            <motion.button
              key={video.id}
              className="video-card"
              style={{ '--video-accent': video.accentColor }}
              onClick={() => openVideo(video)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: i * 0.07 }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
            >
              {/* YouTube thumbnail */}
              <div className="video-card__thumb-wrap">
                <img
                  src={`https://img.youtube.com/vi/${video.youtubeId}/mqdefault.jpg`}
                  alt={video.title}
                  className="video-card__thumb"
                  loading="lazy"
                />
                <div className="video-card__overlay" />
                <div className="video-card__play">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M5 3l14 9-14 9V3z" />
                  </svg>
                </div>
              </div>

              <div className="video-card__info">
                <span className="video-card__year">{video.year}</span>
                <p className="video-card__title">{video.title}</p>
                <p className="video-card__desc">{video.description}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </Section>

      {/* ── Video modal ──────────────────────────────────── */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            className="video-modal-backdrop"
            variants={modalBackdrop}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeVideo}
          >
            <motion.div
              className="video-modal"
              variants={modalPanel}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="video-modal__header">
                <div>
                  <p className="video-modal__year">{activeVideo.year}</p>
                  <h3 className="video-modal__title">{activeVideo.title}</h3>
                </div>
                <button
                  className="video-modal__close"
                  onClick={closeVideo}
                  aria-label="Close video"
                >
                  ✕
                </button>
              </div>

              <div className="video-modal__frame-wrap">
                <iframe
                  className="video-modal__frame"
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <p className="video-modal__desc">{activeVideo.description}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}

export default Media;