import React from 'react';
import { useMusic } from '../context/MusicContext';

const SongCard = ({ song, onClick }) => {
  const { playSong, toggleLike, isLiked } = useMusic();
  const handlePlay = (e) => {
    e.stopPropagation();
    playSong(song);
  };
  const handleLike = (e) => {
    e.stopPropagation();
    toggleLike(song.id);
  };

  return (
    <div className="spotify-card hover-lift" onClick={onClick}>
      <img
        src={song.albumArt}
        alt={`${song.title} album cover`}
        className="album-cover"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = `https://picsum.photos/300/300?random=${song.id}`;
        }}
      />
      
      <div className="song-info">
        <h3 className="song-title">{song.title}</h3>
        <p className="song-artist">{song.artist}</p>
      </div>

      <div style={{ position: 'absolute', right: 16, bottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
        <button
          aria-label="Oynat"
          className="play-button"
          onClick={handlePlay}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </button>
        <button
          aria-label="Beğen"
          title="Beğen"
          onClick={handleLike}
          className="rounded-full bg-transparent border border-gray-600 text-gray-300 hover:text-white hover:border-white"
          style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={isLiked(song.id) ? 'currentColor' : 'none'} stroke="currentColor">
            <path d="M12 21s-6-4.35-9-7.35C1 12 1 8.5 3.5 6.5S8 5 9.5 7C11 5 14.5 5 16.5 6.5S23 12 21 13.65 12 21 12 21z"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default SongCard;
