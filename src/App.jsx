import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

const Home     = lazy(() => import('./pages/Home'));
const Timeline = lazy(() => import('./pages/Timeline'));
const Album    = lazy(() => import('./pages/Album'));
const Media    = lazy(() => import('./pages/Media'));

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
