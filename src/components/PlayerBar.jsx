import React from 'react';
import { useMusic } from '../context/MusicContext';

const formatTime = (sec) => {
  if (!sec || Number.isNaN(sec)) return '0:00';
  const minutes = Math.floor(sec / 60);
  const seconds = Math.floor(sec % 60).toString().padStart(2, '0');
  return `${minutes}:${seconds}`;
};

const PlayerBar = () => {
  const {
    currentSong,
    isPlaying,
    currentTime,
    duration,
    volume,
    togglePlay,
    seekTo,
    setPlayerVolume,
    stopSong
  } = useMusic();

  if (!currentSong) return null;

  return (
    <div className="fixed left-0 right-0 bottom-0 bg-black/80 backdrop-blur border-t border-gray-800" style={{ marginLeft: 240 }}>
      <div className="px-6 py-3 grid grid-cols-3 items-center">
        {/* Left: Song info */}
        <div className="flex items-center space-x-3 min-w-0">
          <img src={currentSong.albumArt} alt={currentSong.title} className="w-12 h-12 rounded" />
          <div className="min-w-0">
            <div className="truncate font-medium">{currentSong.title}</div>
            <div className="truncate text-sm text-gray-400">{currentSong.artist}</div>
          </div>
        </div>

        {/* Middle: Controls */}
        <div className="flex flex-col items-center space-y-2">
          <div className="flex items-center space-x-4">
            <button onClick={stopSong} className="spotify-button secondary px-3 py-1">■</button>
            <button onClick={togglePlay} className="spotify-button px-5 py-2">
              {isPlaying ? 'Duraklat' : 'Oynat'}
            </button>
          </div>
          <div className="flex items-center space-x-3 w-full max-w-xl">
            <span className="text-xs text-gray-400 w-10 text-right">{formatTime(currentTime)}</span>
            <input
              type="range"
              min={0}
              max={duration || 0}
              value={Math.min(currentTime, duration || 0)}
              onChange={(e) => seekTo(Number(e.target.value))}
              className="flex-1"
            />
            <span className="text-xs text-gray-400 w-10">{formatTime(duration)}</span>
          </div>
        </div>

        {/* Right: Volume */}
        <div className="flex items-center justify-end space-x-3">
          <span className="text-xs text-gray-400">Ses</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => setPlayerVolume(Number(e.target.value))}
          />
        </div>
      </div>
    </div>
  );
};

export default PlayerBar;


