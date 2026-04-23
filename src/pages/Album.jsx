import { useState } from 'react';
import { motion } from 'framer-motion';
import Section from '../components/Section';
import AlbumCard from '../components/AlbumCard';
import Player from '../components/Player';
import { albums } from '../data/albumsData';
import useItunesPreview from '../hooks/UseItunesPreview';

/* ── Animation variants ─────────────────────────────────── */
const pageHeader = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

/* ── Component ──────────────────────────────────────────── */
function Album() {
  const [activeAlbum,  setActiveAlbum]  = useState(null);
  const [currentTrack, setCurrentTrack] = useState(null);
  const { fetchPreview, loading: previewLoading } = useItunesPreview();

  async function handleAlbumClick(album) {
    /* Clicking the same album again → close everything */
    if (activeAlbum?.id === album.id) {
      setActiveAlbum(null);
      setCurrentTrack(null);
      return;
    }

    setActiveAlbum(album);
    setCurrentTrack(null); // clear while loading

    /* Fetch 30-second iTunes preview */
    const previewUrl = await fetchPreview(album.itunesSearchTerm);

    setCurrentTrack({
      title:  album.featuredTrack,
      artist: 'Juice WRLD',
      cover:  album.cover || null,
      src:    previewUrl || '',
    });
  }

  function handleClose() {
    setActiveAlbum(null);
    setCurrentTrack(null);
  }

  return (
    <main className="page album-page">

      {/* ── Page header ──────────────────────────────────── */}
      <motion.div
        className="page-header"
        initial="hidden"
        animate="visible"
        variants={pageHeader}
      >
        <span className="page-header__kicker">Discography</span>
        <h1 className="page-header__title">ALBUMS</h1>
        <p className="page-header__sub">
          Four eras. One voice. Every record that defined a generation.
        </p>
      </motion.div>

      {/* ── Albums grid ──────────────────────────────────── */}
      <Section className="album-section">
        <div className="albums-grid">
          {albums.map((album, i) => (
            <div
              key={album.id}
              onClick={() => handleAlbumClick(album)}
              className={`album-card-wrapper ${
                activeAlbum?.id === album.id ? 'album-card-wrapper--active' : ''
              }`}
            >
              <AlbumCard
                id={album.id}
                title={album.title}
                year={album.year}
                cover={album.cover}
                tracks={album.tracks}
                accentColor={album.accentColor}
                index={i}
              />
            </div>
          ))}
        </div>
      </Section>

      {/* ── Album detail panel ───────────────────────────── */}
      {activeAlbum && (
        <Section className="album-detail-section">
          <motion.div
            className="album-detail"
            style={{ '--detail-accent': activeAlbum.accentColor }}
            key={activeAlbum.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <div className="album-detail__art-wrap">
              {activeAlbum.cover ? (
                <img
                  src={activeAlbum.cover}
                  alt={activeAlbum.title}
                  className="album-detail__art"
                />
              ) : (
                <div className="album-detail__art-placeholder">
                  {activeAlbum.title.charAt(0)}
                </div>
              )}
            </div>

            <div className="album-detail__info">
              <span className="album-detail__label">{activeAlbum.label}</span>
              <h2 className="album-detail__title">{activeAlbum.title}</h2>
              <span className="album-detail__year">{activeAlbum.year}</span>
              <p className="album-detail__desc">{activeAlbum.description}</p>

              {/* Preview loading state */}
              {previewLoading && (
                <p className="album-detail__preview-status">
                  Loading preview for "{activeAlbum.featuredTrack}"…
                </p>
              )}

              {currentTrack && !previewLoading && (
                <p className="album-detail__preview-status">
                  ▶ Now previewing — {currentTrack.title}
                  <span className="album-detail__preview-note"> · 30s iTunes preview</span>
                </p>
              )}

              <div className="album-detail__tracks">
                <p className="album-detail__tracks-heading">Full Tracklist</p>
                <ol className="album-detail__track-list">
                  {activeAlbum.tracks.map((track, i) => (
                    <li key={i} className="album-detail__track">
                      <span className="album-detail__track-num">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {track}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </motion.div>
        </Section>
      )}

      {/* ── Player ───────────────────────────────────────── */}
      <Player
        track={currentTrack}
        onClose={handleClose}
      />

    </main>
  );
}

export default Album;