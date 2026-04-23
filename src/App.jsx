import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Timeline from './pages/Timeline';
import Album from './pages/Album';
import Media from './pages/Media';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/album" element={<Album />} />
        <Route path="/media" element={<Media />} />
      </Routes>
    </>
  );
}

export default App;
