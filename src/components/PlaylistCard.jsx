import React from 'react';
import { useMusic } from '../context/MusicContext';

const PlaylistCard = ({ playlist, onClick }) => {
  const { songs, playSong } = useMusic();
  const handlePlay = (e) => {
    e.stopPropagation();
    const firstSong = (playlist.songIds || [])
      .map(id => songs.find(s => s.id === id))
      .find(Boolean);
    if (firstSong) {
      playSong(firstSong);
    }
  };

  return (
    <div className="spotify-card hover-lift" onClick={onClick}>
      <div className="relative">
        <img
          src={playlist.coverImage || `https://picsum.photos/300/300?random=${playlist.id}`}
          alt={`${playlist.name} cover`}
          className="album-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = `https://picsum.photos/300/300?random=${playlist.id}`;
          }}
        />
        
        <button className="play-button" onClick={handlePlay}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </button>
      </div>

      <div className="song-info">
        <h3 className="song-title">{playlist.name}</h3>
        <p className="song-artist">{playlist.description}</p>
        <p className="text-xs text-gray-400 mt-1">{playlist.songIds?.length || 0} şarkı</p>
      </div>
    </div>
  );
};

export default PlaylistCard;

