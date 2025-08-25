import React from 'react';
import { useMusic } from '../context/MusicContext';
import SongCard from '../components/SongCard';
import PlaylistCard from '../components/PlaylistCard';

const Home = ({ onPlaylistClick }) => {
  const { songs, playlists, loading, createPlaylist } = useMusic();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  const featuredSongs = songs?.slice(0, 8) || [];
  const featuredPlaylists = playlists?.slice(0, 6) || [];

  return (
    <div className="gradient-bg min-h-screen">
      {/* Hero Section */}
      <div className="header">
        <h1>Hoş Geldin</h1>
        <p>Müziğin büyülü dünyasını keşfet</p>
      </div>

      {/* Featured Songs */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Öne Çıkan Şarkılar</h2>
          <button className="spotify-button secondary">Tümünü Gör</button>
        </div>
        <div className="music-grid">
          {featuredSongs.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      </section>

      {/* Featured Playlists */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Popüler Çalma Listeleri</h2>
          <button className="spotify-button secondary">Tümünü Gör</button>
        </div>
        <div className="music-grid">
          {featuredPlaylists.map((playlist) => (
            <PlaylistCard 
              key={playlist.id} 
              playlist={playlist}
              onClick={() => onPlaylistClick(playlist)}
            />
          ))}
        </div>
      </section>

      {/* Recently Played */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Son Çalınanlar</h2>
        <div className="music-grid">
          {songs?.slice(8, 16).map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      </section>

      {/* Quick Actions */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Hızlı Erişim</h2>
        <div className="music-grid">
          <div
            className="spotify-card text-center p-8 cursor-pointer hover-lift"
            onClick={() => {
              const playlist = createPlaylist({ name: 'Yeni Çalma Listesi', description: 'Benim listem', songIds: [] });
              onPlaylistClick(playlist);
            }}
          >
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2">Yeni Çalma Listesi</h3>
            <p className="text-gray-400">Kendi koleksiyonunu oluştur</p>
          </div>
          
          <div className="spotify-card text-center p-8 cursor-pointer hover-lift" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2">Favori Şarkılar</h3>
            <p className="text-gray-400">Beğendiğin şarkıları topla</p>
          </div>
          
          <div className="spotify-card text-center p-8 cursor-pointer hover-lift" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2">Keşfet</h3>
            <p className="text-gray-400">Yeni müzikler bul</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
