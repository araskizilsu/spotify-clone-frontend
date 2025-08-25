import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Search from './pages/Search';
import Library from './pages/Library';
import Playlist from './pages/Playlist';
import { MusicProvider } from './context/MusicContext';
import PlayerBar from './components/PlayerBar';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentPlaylist, setCurrentPlaylist] = useState(null);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onPlaylistClick={(playlist) => {
          setCurrentPlaylist(playlist);
          setCurrentPage('playlist');
        }} />;
      case 'search':
        return <Search />;
      case 'library':
        return <Library onPlaylistClick={(playlist) => {
          setCurrentPlaylist(playlist);
          setCurrentPage('playlist');
        }} />;
      case 'playlist':
        return <Playlist playlist={currentPlaylist} onBack={() => setCurrentPage('home')} />;
      default:
        return <Home />;
    }
  };

  return (
    <MusicProvider>
      <div className="app">
        <Sidebar 
          currentPage={currentPage} 
          onPageChange={setCurrentPage}
        />
        <main className="main-content">
          {renderPage()}
        </main>
        <PlayerBar />
      </div>
    </MusicProvider>
  );
};

export default App;

