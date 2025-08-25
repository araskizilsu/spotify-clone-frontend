import React, { useState } from 'react';
import { useMusic } from '../context/MusicContext';
import PlaylistCard from '../components/PlaylistCard';
import SongCard from '../components/SongCard';

const Library = ({ onPlaylistClick }) => {
  const { playlists, songs, loading, likedSongIds } = useMusic();
  const [activeTab, setActiveTab] = useState('playlists');

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="gradient-bg min-h-screen">
      {/* Header */}
      <div className="header">
        <h1>Kütüphanen</h1>
        <p>Çalma listelerin ve beğendiğin şarkılar</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 mb-8 bg-gray-800 p-1 rounded-lg w-fit">
        <button
          className={`px-6 py-2 rounded-md font-medium transition-colors ${
            activeTab === 'playlists'
              ? 'bg-green-500 text-white'
              : 'text-gray-400 hover:text-white'
          }`}
          onClick={() => setActiveTab('playlists')}
        >
          Çalma Listeleri
        </button>
        <button
          className={`px-6 py-2 rounded-md font-medium transition-colors ${
            activeTab === 'songs'
              ? 'bg-green-500 text-white'
              : 'text-gray-400 hover:text-white'
          }`}
          onClick={() => setActiveTab('songs')}
        >
          Şarkılar
        </button>
        <button
          className={`px-6 py-2 rounded-md font-medium transition-colors ${
            activeTab === 'albums'
              ? 'bg-green-500 text-white'
              : 'text-gray-400 hover:text-white'
          }`}
          onClick={() => setActiveTab('albums')}
        >
          Albümler
        </button>
      </div>

      {/* Content */}
      {activeTab === 'playlists' && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Çalma Listeleri</h2>
            <button className="spotify-button">Yeni Çalma Listesi</button>
          </div>
          
          {playlists.length > 0 ? (
          <div className="music-grid">
              {playlists.map((playlist) => (
                <PlaylistCard 
                  key={playlist.id} 
                  playlist={playlist}
                  onClick={() => onPlaylistClick(playlist)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Henüz çalma listen yok</h3>
              <p className="text-gray-400 mb-6">
                İlk çalma listeni oluştur ve müzik koleksiyonunu başlat
              </p>
              <button className="spotify-button">İlk Çalma Listenizi Oluşturun</button>
            </div>
          )}
        </section>
      )}

      {activeTab === 'songs' && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Beğenilen Şarkılar</h2>
            <button className="spotify-button secondary">Tümünü Gör</button>
          </div>
          
          <div className="music-grid">
            {(likedSongIds.length ? songs.filter(s => likedSongIds.includes(s.id)) : songs.slice(0, 12)).map((song) => (
              <SongCard key={song.id} song={song} />
            ))}
          </div>
        </section>
      )}

      {activeTab === 'albums' && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Albümler</h2>
            <button className="spotify-button secondary">Tümünü Gör</button>
          </div>
          
          <div className="music-grid">
            {songs.slice(0, 8).map((song) => (
              <SongCard key={song.id} song={song} />
            ))}
          </div>
        </section>
      )}

      {/* İstatistikler kaldırıldı */}
    </div>
  );
};

export default Library;
