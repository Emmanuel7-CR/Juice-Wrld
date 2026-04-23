import { motion } from 'framer-motion';
import { indexedFadeUp, cardHover, cardArtHover } from '../animations/variants';

/**
 * AlbumCard
 * Displays a single album in the Albums grid.
 *
 * Props (from albumsData.js shape):
 *   id          {string}   - Unique slug / key
 *   title       {string}   - Album title
 *   year        {number}   - Release year
 *   cover       {string}   - Image path or URL
 *   tracks      {string[]} - Preview track list
 *   accentColor {string}   - Optional per-album CSS color string
 *   index       {number}   - Position index used for stagger delay
 */
function AlbumCard({ id, title, year, cover, tracks = [], accentColor, index = 0 }) {
  return (
    <motion.article
      className="album-card"
      style={{ '--album-accent': accentColor || 'var(--accent)' }}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={indexedFadeUp}
      whileHover="hover"
      animate="rest"
    >
      <motion.div className="album-card__art-wrap" variants={cardArtHover}>
        {cover ? (
          <img
            src={cover}
            alt={`${title} cover art`}
            className="album-card__art"
          />
        ) : (
          <div className="album-card__art-placeholder">
            <span>{title.charAt(0)}</span>
          </div>
        )}
        <div className="album-card__overlay" />
      </motion.div>

      <div className="album-card__info">
        <div className="album-card__meta">
          <h3 className="album-card__title">{title}</h3>
          <span className="album-card__year">{year}</span>
        </div>

        {tracks.length > 0 && (
          <ol className="album-card__tracks">
            {tracks.slice(0, 4).map((track, i) => (
              <li key={i} className="album-card__track">
                <span className="album-card__track-num">{String(i + 1).padStart(2, '0')}</span>
                {track}
              </li>
            ))}
          </ol>
        )}
      </div>
    </motion.article>
  );
}

export default AlbumCard;
