import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

const Home     = lazy(() => import('./pages/Home'));
const Timeline = lazy(() => import('./pages/Timeline'));
const Album    = lazy(() => import('./pages/Album'));
const Media    = lazy(() => import('./pages/Media'));

/* Prefetch all page chunks after the initial load.
   By the time the user taps a nav link the JS is already
   cached — eliminates the "chunk download" navigation delay. */
function prefetchPages() {
  import('./pages/Timeline');
  import('./pages/Album');
  import('./pages/Media');
}

function PageLoader() {
  return (
    <div style={{
      minHeight: '100svh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--color-text-muted)',
      fontSize: 'var(--text-sm)',
      letterSpacing: '0.1em',
    }}>
      Loading…
    </div>
  );
}

function App() {
  /* Prefetch remaining pages once the app is idle */
  useEffect(() => {
    if ('requestIdleCallback' in window) {
      requestIdleCallback(prefetchPages);
    } else {
      setTimeout(prefetchPages, 2000);
    }
  }, []);

  return (
    <>
      <Navbar />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/"         element={<Home />}     />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/album"    element={<Album />}    />
          <Route path="/media"    element={<Media />}    />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;