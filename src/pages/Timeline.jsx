import { motion } from 'framer-motion';
import Section from '../components/Section';
import TimelineItem from '../components/TimelineItem';
import { timeline } from '../data/timelineData';
import { getAlbumById } from '../data/albumsData';

/* ── Animation variants ─────────────────────────────────── */
const pageHeader = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

/* ── Component ──────────────────────────────────────────── */
function Timeline() {
  return (
    <main className="page timeline-page">

      {/* ── Page header ──────────────────────────────────── */}
      <motion.div
        className="page-header"
        initial="hidden"
        animate="visible"
        variants={pageHeader}
      >
        <span className="page-header__kicker">Career Milestones</span>
        <h1 className="page-header__title">TIMELINE</h1>
        <p className="page-header__sub">
          From bedroom recordings in Illinois to global icon — every chapter.
        </p>
      </motion.div>

      {/* ── Timeline + featured panel ─────────────────────── */}
      <Section className="timeline-section">
        <div className="timeline-layout">

          {/* Left — scrollable timeline spine */}
          <div className="timeline-spine">
            {timeline.map((item, i) => (
              <TimelineItem
                key={item.id}
                year={item.year}
                title={item.title}
                description={item.description}
                highlightAlbum={item.highlightAlbum}
                index={i}
              />
            ))}
          </div>

          {/* Right — sticky album highlights panel */}
          <aside className="timeline-highlights">
            <p className="timeline-highlights__label">Featured Albums</p>
            <div className="timeline-highlights__list">
              {timeline
                .filter((item) => item.highlightAlbum)
                .map((item, i) => {
                  const album = getAlbumById(item.highlightAlbum);
                  if (!album) return null;
                  return (
                    <motion.div
                      key={item.id}
                      className="highlight-card"
                      style={{ '--highlight-accent': album.accentColor }}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.45, ease: 'easeOut', delay: i * 0.1 }}
                    >
                      <div
                        className="highlight-card__art"
                        style={{
                          backgroundImage: album.cover
                            ? `url(${album.cover})`
                            : 'none',
                          '--fallback-color': album.accentColor,
                        }}
                      >
                        {!album.cover && (
                          <span className="highlight-card__initial">
                            {album.title.charAt(0)}
                          </span>
                        )}
                      </div>
                      <div className="highlight-card__info">
                        <span className="highlight-card__year">{album.year}</span>
                        <p className="highlight-card__title">{album.title}</p>
                      </div>
                    </motion.div>
                  );
                })}
            </div>
          </aside>

        </div>
      </Section>

    </main>
  );
}

export default Timeline;
