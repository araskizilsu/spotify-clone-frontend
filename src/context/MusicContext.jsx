import React, { createContext, useContext, useState, useEffect, useMemo, useRef } from 'react';

const MusicContext = createContext();

export const useMusic = () => {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error('useMusic must be used within a MusicProvider');
  }
  return context;
};

// Mock data
const mockSongs = [
  {
    id: 1,
    title: "Bohemian Rhapsody",
    artist: "Queen",
    album: "A Night at the Opera",
    albumArt: "https://picsum.photos/300/300?random=1",
    duration: "5:55",
    genre: "Rock",
    year: 1975,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "Hotel California",
    artist: "Eagles",
    album: "Hotel California",
    albumArt: "https://picsum.photos/300/300?random=2",
    duration: "6:30",
    genre: "Rock",
    year: 1976,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "Imagine",
    artist: "John Lennon",
    album: "Imagine",
    albumArt: "https://picsum.photos/300/300?random=3",
    duration: "3:03",
    genre: "Pop",
    year: 1971,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },
  {
    id: 4,
    title: "Stairway to Heaven",
    artist: "Led Zeppelin",
    album: "Led Zeppelin IV",
    albumArt: "https://picsum.photos/300/300?random=4",
    duration: "8:02",
    genre: "Rock",
    year: 1971,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  },
  {
    id: 5,
    title: "Billie Jean",
    artist: "Michael Jackson",
    album: "Thriller",
    albumArt: "https://picsum.photos/300/300?random=5",
    duration: "4:54",
    genre: "Pop",
    year: 1982,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
  },
  {
    id: 6,
    title: "Smells Like Teen Spirit",
    artist: "Nirvana",
    album: "Nevermind",
    albumArt: "https://picsum.photos/300/300?random=6",
    duration: "5:01",
    genre: "Grunge",
    year: 1991,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
  },
  {
    id: 7,
    title: "Like a Rolling Stone",
    artist: "Bob Dylan",
    album: "Highway 61 Revisited",
    albumArt: "https://picsum.photos/300/300?random=7",
    duration: "6:13",
    genre: "Folk Rock",
    year: 1965,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
  },
  {
    id: 8,
    title: "I Can't Get No Satisfaction",
    artist: "The Rolling Stones",
    album: "Out of Our Heads",
    albumArt: "https://picsum.photos/300/300?random=8",
    duration: "3:42",
    genre: "Rock",
    year: 1965,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
  },
  {
    id: 9,
    title: "Yesterday",
    artist: "The Beatles",
    album: "Help!",
    albumArt: "https://picsum.photos/300/300?random=9",
    duration: "2:05",
    genre: "Pop",
    year: 1965,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3"
  },
  {
    id: 10,
    title: "Good Vibrations",
    artist: "The Beach Boys",
    album: "Smiley Smile",
    albumArt: "https://picsum.photos/300/300?random=10",
    duration: "3:37",
    genre: "Pop",
    year: 1966,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3"
  },
  {
    id: 11,
    title: "Johnny B. Goode",
    artist: "Chuck Berry",
    album: "Chuck Berry Is on Top",
    albumArt: "https://picsum.photos/300/300?random=11",
    duration: "2:41",
    genre: "Rock and Roll",
    year: 1958,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3"
  },
  {
    id: 12,
    title: "I Want to Hold Your Hand",
    artist: "The Beatles",
    album: "Meet the Beatles!",
    albumArt: "https://picsum.photos/300/300?random=12",
    duration: "2:24",
    genre: "Pop",
    year: 1963,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3"
  },
  {
    id: 13,
    title: "Respect",
    artist: "Aretha Franklin",
    album: "I Never Loved a Man the Way I Love You",
    albumArt: "https://picsum.photos/300/300?random=13",
    duration: "2:27",
    genre: "Soul",
    year: 1967,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3"
  },
  {
    id: 14,
    title: "What's Going On",
    artist: "Marvin Gaye",
    album: "What's Going On",
    albumArt: "https://picsum.photos/300/300?random=14",
    duration: "3:53",
    genre: "Soul",
    year: 1971,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3"
  },
  {
    id: 15,
    title: "Superstition",
    artist: "Stevie Wonder",
    album: "Talking Book",
    albumArt: "https://picsum.photos/300/300?random=15",
    duration: "4:26",
    genre: "Funk",
    year: 1972,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3"
  },
  {
    id: 16,
    title: "Purple Haze",
    artist: "Jimi Hendrix",
    album: "Are You Experienced",
    albumArt: "https://picsum.photos/300/300?random=16",
    duration: "2:50",
    genre: "Rock",
    year: 1967,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3"
  },
  {
    id: 17,
    title: "Light My Fire",
    artist: "The Doors",
    album: "The Doors",
    albumArt: "https://picsum.photos/300/300?random=17",
    duration: "7:06",
    genre: "Rock",
    year: 1967,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3"
  },
  {
    id: 18,
    title: "My Generation",
    artist: "The Who",
    album: "My Generation",
    albumArt: "https://picsum.photos/300/300?random=18",
    duration: "3:18",
    genre: "Rock",
    year: 1965,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3"
  },
  {
    id: 19,
    title: "A Day in the Life",
    artist: "The Beatles",
    album: "Sgt. Pepper's Lonely Hearts Club Band",
    albumArt: "https://picsum.photos/300/300?random=19",
    duration: "5:33",
    genre: "Rock",
    year: 1967,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3"
  },
  {
    id: 20,
    title: "Gimme Shelter",
    artist: "The Rolling Stones",
    album: "Let It Bleed",
    albumArt: "https://picsum.photos/300/300?random=20",
    duration: "4:31",
    genre: "Rock",
    year: 1969,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3"
  }
];

const mockPlaylists = [
  {
    id: 1,
    name: "Rock Classics",
    description: "The best rock songs of all time",
    songIds: [1, 2, 4, 7, 8, 11, 16, 17, 18, 20],
    coverImage: "https://picsum.photos/300/300?random=rock",
    createdAt: "2024-01-15"
  },
  {
    id: 2,
    name: "Pop Hits",
    description: "Timeless pop music favorites",
    songIds: [3, 5, 9, 10, 12, 13, 14, 15, 1, 2],
    coverImage: "https://picsum.photos/300/300?random=pop",
    createdAt: "2024-01-20"
  },
  {
    id: 3,
    name: "Soul & Funk",
    description: "Smooth soul and groovy funk",
    songIds: [13, 14, 15],
    coverImage: "https://picsum.photos/300/300?random=soul",
    createdAt: "2024-02-01"
  },
  {
    id: 4,
    name: "90s Alternative",
    description: "Alternative rock from the 90s",
    songIds: [6],
    coverImage: "https://picsum.photos/300/300?random=90s",
    createdAt: "2024-02-10"
  },
  {
    id: 5,
    name: "Workout Mix",
    description: "High energy songs for your workout",
    songIds: [5, 6, 7, 8, 9],
    coverImage: "https://picsum.photos/300/300?random=workout",
    createdAt: "2024-02-15"
  }
];

export const MusicProvider = ({ children }) => {
  const [songs, setSongs] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [likedSongIds, setLikedSongIds] = useState([]);
  const audioRef = useRef(null);

  useEffect(() => {
    // Simulate API loading
    const timer = setTimeout(() => {
      setSongs(mockSongs);
      setPlaylists(mockPlaylists);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Initialize audio element once
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.preload = 'metadata';
      audioRef.current.volume = volume;

      const handleTimeUpdate = () => {
        setCurrentTime(audioRef.current.currentTime || 0);
      };
      const handleLoadedMetadata = () => {
        setDuration(audioRef.current.duration || 0);
      };
      const handleEnded = () => {
        setIsPlaying(false);
      };

      audioRef.current.addEventListener('timeupdate', handleTimeUpdate);
      audioRef.current.addEventListener('loadedmetadata', handleLoadedMetadata);
      audioRef.current.addEventListener('ended', handleEnded);

      return () => {
        if (audioRef.current) {
          audioRef.current.removeEventListener('timeupdate', handleTimeUpdate);
          audioRef.current.removeEventListener('loadedmetadata', handleLoadedMetadata);
          audioRef.current.removeEventListener('ended', handleEnded);
        }
      };
    }
  }, [volume]);

  const playSong = async (song) => {
    try {
      if (!audioRef.current) return;
      if (currentSong?.id !== song.id) {
        setCurrentSong(song);
        audioRef.current.src = song.audioUrl;
        await audioRef.current.play();
        setIsPlaying(true);
      } else {
        await audioRef.current.play();
        setIsPlaying(true);
      }
    } catch (e) {
      console.error('Audio play error:', e);
    }
  };

  const pauseSong = () => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    setIsPlaying(false);
  };

  const stopSong = () => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
    setCurrentSong(null);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      pauseSong();
    } else if (currentSong) {
      playSong(currentSong);
    }
  };

  const seekTo = (timeInSeconds) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = Math.min(Math.max(timeInSeconds, 0), duration || 0);
    setCurrentTime(audioRef.current.currentTime);
  };

  const setPlayerVolume = (v) => {
    const clamped = Math.min(Math.max(v, 0), 1);
    setVolume(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
    }
  };

  const toggleLike = (songId) => {
    setLikedSongIds((prev) =>
      prev.includes(songId) ? prev.filter((id) => id !== songId) : [...prev, songId]
    );
  };

  const isLiked = (songId) => likedSongIds.includes(songId);

  const createPlaylist = ({ name = 'Yeni Çalma Listesi', description = '', songIds = [] } = {}) => {
    const newId = (playlists[playlists.length - 1]?.id || 0) + 1;
    const newPlaylist = {
      id: newId,
      name,
      description,
      songIds,
      coverImage: `https://picsum.photos/300/300?random=new-${newId}`,
      createdAt: new Date().toISOString().slice(0, 10)
    };
    setPlaylists((prev) => [...prev, newPlaylist]);
    return newPlaylist;
  };

  const value = {
    songs,
    playlists,
    loading,
    currentSong,
    isPlaying,
    currentTime,
    duration,
    volume,
    likedSongIds,
    playSong,
    pauseSong,
    stopSong,
    togglePlay,
    seekTo,
    setPlayerVolume,
    toggleLike,
    isLiked,
    createPlaylist
  };

  return (
    <MusicContext.Provider value={value}>
      {children}
    </MusicContext.Provider>
  );
};






