import React from 'react';
import { useMusic } from '../context/MusicContext';
import SongCard from '../components/SongCard';

const Playlist = ({ playlist, onBack }) => {
  const { songs, loading } = useMusic();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (!playlist) {
    return (
      <div className="gradient-bg min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Çalma listesi bulunamadı</h1>
          <button onClick={onBack} className="spotify-button">Geri Dön</button>
        </div>
      </div>
    );
  }

  const playlistSongs = playlist.songIds?.map(songId => 
    songs.find(song => song.id === songId)
  ).filter(Boolean) || [];

  return (
    <div className="gradient-bg min-h-screen">
      {/* Back Button */}
      <div className="mb-6">
        <button 
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
          <span>Geri Dön</span>
        </button>
      </div>

      {/* Playlist Header */}
      <div className="mb-12">
        <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
          {/* Cover Image */}
          <div className="w-48 h-48 rounded-lg overflow-hidden shadow-2xl">
            <img
              src={playlist.coverImage || `https://picsum.photos/400/400?random=${playlist.id}`}
              alt={`${playlist.name} cover`}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Playlist Info */}
          <div className="flex-1">
            <span className="text-sm text-gray-400 uppercase tracking-wider">Çalma Listesi</span>
            <h1 className="text-5xl font-bold mb-4">{playlist.name}</h1>
            <p className="text-lg text-gray-300 mb-4">{playlist.description}</p>
            
            <div className="flex items-center space-x-6 text-sm text-gray-400 mb-6">
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                {playlistSongs.length} şarkı
              </span>
              <span>•</span>
              <span>{Math.round(playlistSongs.length * 3.5)} dakika</span>
              <span>•</span>
              <span>{playlist.createdAt}</span>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4">
              <button className="spotify-button flex items-center space-x-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
                <span>Çal</span>
              </button>
              <button className="spotify-button secondary flex items-center space-x-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                <span>Beğen</span>
              </button>
              <button className="spotify-button secondary flex items-center space-x-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16 5l-1.42 1.42-1.59-1.59V16h-1.02V4.83L13.42 6.25 12 4.83 16 0.83 20 4.83l-1.42 1.42-1.59-1.59V16h-1.02V4.83L16 6.25 14.58 4.83 13.17 6.25z"/>
                </svg>
                <span>Paylaş</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Songs List */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Şarkılar</h2>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-400">{playlistSongs.length} şarkı</span>
            <button className="spotify-button secondary">Çalma Listesine Ekle</button>
          </div>
        </div>

        {playlistSongs.length > 0 ? (
          <div className="music-grid">
            {playlistSongs.map((song) => (
              <SongCard key={song.id} song={song} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"/>
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Bu çalma listesinde henüz şarkı yok</h3>
            <p className="text-gray-400 mb-6">
              İlk şarkınızı ekleyerek çalma listenizi başlatın!
            </p>
            <button className="spotify-button">Şarkı Ekle</button>
          </div>
        )}
      </section>

      {/* Playlist Stats */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold mb-6">İstatistikler</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="spotify-card text-center p-6">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"/>
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-1">Toplam Şarkı</h3>
            <p className="text-2xl font-bold text-green-400">{playlistSongs.length}</p>
          </div>
          
          <div className="spotify-card text-center p-6">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-1">Toplam Süre</h3>
            <p className="text-2xl font-bold text-green-400">{Math.round(playlistSongs.length * 3.5)} dk</p>
          </div>
          
          <div className="spotify-card text-center p-6">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-1">Beğeniler</h3>
            <p className="text-2xl font-bold text-green-400">0</p>
          </div>
          
          <div className="spotify-card text-center p-6">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-1">Yorumlar</h3>
            <p className="text-2xl font-bold text-green-400">0</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Playlist;

