/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { BandLabProvider } from './context/BandLabContext';
import { AudioPlayerProvider } from './context/AudioPlayerContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { NowPlayingBar } from './components/NowPlayingBar';
import { HomePage } from './pages/HomePage';
import { MusicPage } from './pages/MusicPage';
import { AboutPage } from './pages/AboutPage';
import { ConnectPage } from './pages/ConnectPage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <HashRouter>
      <BandLabProvider>
        <AudioPlayerProvider>
          <ScrollToTop />
          <div className="flex min-h-screen flex-col bg-[#400F07] text-[#FFF8F6]">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/music" element={<MusicPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/connect" element={<ConnectPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </main>
            <Footer />
            <NowPlayingBar />
          </div>
        </AudioPlayerProvider>
      </BandLabProvider>
    </HashRouter>
  );
}
