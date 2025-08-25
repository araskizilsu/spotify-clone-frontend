import React, { useState } from 'react';
import { useMusic } from '../context/MusicContext';
import SongCard from '../components/SongCard';

const Search = () => {
  const { songs, loading } = useMusic();
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  const handleSearch = (term) => {
    setSearchTerm(term);
    if (term.trim() === '') {
      setSearchResults([]);
      return;
    }

    const results = songs.filter(song => 
      song.title.toLowerCase().includes(term.toLowerCase()) ||
      song.artist.toLowerCase().includes(term.toLowerCase()) ||
      song.album.toLowerCase().includes(term.toLowerCase())
    );
    setSearchResults(results);
  };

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
        <h1>Ara</h1>
        <p>Favori şarkılarını, sanatçılarını ve albümlerini bul</p>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Şarkı, sanatçı veya albüm ara..."
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          className="search-bar"
        />
      </div>

      {/* Search Results */}
      {searchTerm && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">
            Arama Sonuçları: "{searchTerm}"
          </h2>
          {searchResults.length > 0 ? (
            <div className="music-grid">
              {searchResults.map((song) => (
                <SongCard key={song.id} song={song} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Sonuç bulunamadı</h3>
              <p className="text-gray-400">
                "{searchTerm}" için arama sonucu bulunamadı. Farklı anahtar kelimeler deneyin.
              </p>
            </div>
          )}
        </section>
      )}

      {/* Browse Categories */}
      {!searchTerm && (
        <section>
          <h2 className="text-2xl font-bold mb-6">Kategoriler</h2>
          <div className="music-grid">
            {[
              { name: 'Pop', color: 'bg-pink-500', icon: '🎵' },
              { name: 'Rock', color: 'bg-red-500', icon: '🎸' },
              { name: 'Jazz', color: 'bg-blue-500', icon: '🎷' },
              { name: 'Classical', color: 'bg-purple-500', icon: '🎻' },
              { name: 'Hip Hop', color: 'bg-yellow-500', icon: '🎤' },
              { name: 'Electronic', color: 'bg-green-500', icon: '🎧' },
              { name: 'Country', color: 'bg-orange-500', icon: '🤠' },
              { name: 'Blues', color: 'bg-indigo-500', icon: '🎼' }
            ].map((category) => (
              <div
                key={category.name}
                className={`${category.color} rounded-lg p-6 text-center cursor-pointer hover-lift`}
              >
                <div className="text-4xl mb-2">{category.icon}</div>
                <h3 className="font-semibold text-white">{category.name}</h3>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Search;
