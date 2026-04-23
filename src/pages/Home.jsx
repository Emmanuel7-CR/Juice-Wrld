import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Section from '../components/Section';

/* ── Animation variants ─────────────────────────────────── */
const heroContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

const fadeIn = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

/* ── Static data ────────────────────────────────────────── */
const stats = [
  { value: '4',     label: 'Studio Albums'     },
  { value: '9×',    label: 'Platinum Singles'  },
  { value: '2000+', label: 'Unreleased Tracks' },
  { value: '999',   label: 'Forever'           },
];

const navCards = [
  {
    to:      '/timeline',
    heading: 'Timeline',
    sub:     'From Calumet Park to the world stage',
    accent:  '#a259ff',
  },
  {
    to:      '/album',
    heading: 'Albums',
    sub:     'Every studio record, every story',
    accent:  '#5b8fff',
  },
  {
    to:      '/media',
    heading: 'Media',
    sub:     'Videos, visuals & live moments',
    accent:  '#e05c5c',
  },
];

/* ── Component ──────────────────────────────────────────── */
function Home() {
  return (
    <main className="home">

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero__glow" />

        <motion.div
          className="hero__inner"
          variants={heroContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.span className="hero__kicker" variants={fadeUp}>
            999 &nbsp;·&nbsp; 2000 – 2019
          </motion.span>

          <motion.h1 className="hero__title" variants={fadeUp}>
            JUICE<br />WRLD
          </motion.h1>

          <motion.p className="hero__tagline" variants={fadeUp}>
            Rapper · Singer · Songwriter · Visionary
          </motion.p>

          <motion.div className="hero__cta" variants={fadeUp}>
            <Link to="/timeline" className="btn btn--primary">Explore Timeline</Link>
            <Link to="/album"    className="btn btn--ghost">View Albums</Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__scroll-hint"
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1 }}
        >
          <span className="hero__scroll-line" />
          <span className="hero__scroll-label">scroll</span>
        </motion.div>
      </section>

      {/* ── Stats strip ──────────────────────────────────── */}
      <Section className="home__stats-section">
        <div className="stats-grid">
          {stats.map(({ value, label }, i) => (
            <motion.div
              key={label}
              className="stat-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: i * 0.08 }}
            >
              <span className="stat-card__value">{value}</span>
              <span className="stat-card__label">{label}</span>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ── Quote block ──────────────────────────────────── */}
      <Section className="home__quote-section" centered>
        <motion.blockquote
          className="home__quote"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p className="home__quote-text">
            "I want to be one of the greatest to ever do it — not just rap,
            but music in general."
          </p>
          <footer className="home__quote-attr">— Juice WRLD</footer>
        </motion.blockquote>
      </Section>

      {/* ── Navigation cards ─────────────────────────────── */}
      <Section title="EXPLORE" className="home__nav-section">
        <div className="nav-cards">
          {navCards.map(({ to, heading, sub, accent }, i) => (
            <motion.div
              key={to}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: i * 0.1 }}
            >
              <Link
                to={to}
                className="nav-card"
                style={{ '--nav-card-accent': accent }}
              >
                <span className="nav-card__heading">{heading}</span>
                <span className="nav-card__sub">{sub}</span>
                <span className="nav-card__arrow">→</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

    </main>
  );
}

export default Home;
