import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import News from './pages/News';
import LiveStream from './pages/LiveStream';
import Matches from './pages/Matches';
import Standings from './pages/Standings';
import Videos from './pages/Videos';
import Contact from './pages/Contact';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="news" element={<News />} />
          <Route path="live" element={<LiveStream />} />
          <Route path="matches" element={<Matches />} />
          <Route path="standings" element={<Standings />} />
          <Route path="videos" element={<Videos />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
