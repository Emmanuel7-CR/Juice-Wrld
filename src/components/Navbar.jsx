import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  navbarVariants,
  navLinkContainer,
  navLinkItem,
  mobileMenuVariants,
} from '../animations/variants';

/* ── Nav link data ────────────────────────────────────────────── */
const links = [
  { label: 'Home',     to: '/'         },
  { label: 'Timeline', to: '/timeline' },
  { label: 'Albums',   to: '/album'    },
  { label: 'Media',    to: '/media'    },
];

/* ── Hamburger icon ───────────────────────────────────────────── */
function HamburgerIcon({ open }) {
  return (
    <div className="hamburger" aria-hidden="true">
      <motion.span
        className="hamburger__bar"
        animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.25 }}
      />
      <motion.span
        className="hamburger__bar"
        animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.2 }}
      />
      <motion.span
        className="hamburger__bar"
        animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.25 }}
      />
    </div>
  );
}

/* ── Component ────────────────────────────────────────────────── */
function Navbar() {
  const [scrolled,     setScrolled]     = useState(false);
  const [mobileOpen,   setMobileOpen]   = useState(false);
  const location = useLocation();

  /* Close mobile menu on route change */
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  /* Detect scroll to toggle "scrolled" state */
  useEffect(() => {
    function onScroll() { setScrolled(window.scrollY > 24); }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
      variants={navbarVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="navbar__inner">

        {/* ── Logo ─────────────────────────────────────────── */}
        <NavLink to="/" className="navbar__logo" aria-label="Juice WRLD — Home">
          <span className="navbar__logo-text">JUICE WRLD</span>
          <span className="navbar__logo-badge">999</span>
        </NavLink>

        {/* ── Desktop links ────────────────────────────────── */}
        <motion.ul
          className="navbar__links"
          variants={navLinkContainer}
          initial="hidden"
          animate="visible"
        >
          {links.map(({ label, to }) => (
            <motion.li key={to} variants={navLinkItem}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  isActive ? 'navbar__link navbar__link--active' : 'navbar__link'
                }
              >
                <span className="navbar__link-label">{label}</span>
              </NavLink>
            </motion.li>
          ))}
        </motion.ul>

        {/* ── Mobile toggle ────────────────────────────────── */}
        <button
          className="navbar__toggle"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          <HamburgerIcon open={mobileOpen} />
        </button>

      </div>

      {/* ── Mobile menu ──────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="navbar__mobile"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <ul className="navbar__mobile-links">
              {links.map(({ label, to }, i) => (
                <motion.li
                  key={to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                >
                  <NavLink
                    to={to}
                    end={to === '/'}
                    className={({ isActive }) =>
                      isActive
                        ? 'navbar__mobile-link navbar__mobile-link--active'
                        : 'navbar__mobile-link'
                    }
                  >
                    <span className="navbar__mobile-num">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default Navbar;
