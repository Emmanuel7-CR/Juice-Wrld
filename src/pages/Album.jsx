import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import Section from '../components/Section';
import AlbumCard from '../components/AlbumCard';
import Player from '../components/Player';
import { albums } from '../data/albumsData';

/* ── iTunes preview hook (inlined) ─────────────────────── */
function useItunesPreview() {
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);

  const fetchPreview = useCallback(async (searchTerm) => {
    if (!searchTerm) return null;
    setLoading(true);
    setError(null);
    try {
      const encoded = encodeURIComponent(searchTerm);
      const url     = `https://itunes.apple.com/search?term=${encoded}&entity=song&limit=5&country=us`;
      const res     = await fetch(url);
      if (!res.ok) throw new Error(`iTunes API error: ${res.status}`);
      const data    = await res.json();
      const results = data?.results ?? [];
      if (results.length === 0) { setError('No preview found'); return null; }
      const match =
        results.find((r) => r.artistName?.toLowerCase().includes('juice wrld') && r.previewUrl)
        ?? results.find((r) => r.previewUrl);
      if (!match?.previewUrl) { setError('No previewable track found'); return null; }
      return match.previewUrl;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { fetchPreview, loading, error };
}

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
    if (activeAlbum?.id === album.id) {
      setActiveAlbum(null);
      setCurrentTrack(null);
      return;
    }
    setActiveAlbum(album);
    setCurrentTrack(null);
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

      <Player track={currentTrack} onClose={handleClose} />

    </main>
  );
}

export default Album;