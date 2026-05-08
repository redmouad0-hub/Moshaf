import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import axios from "axios";
import surahs from "../data/surahs";
import useLocalStorage from "../hooks/useLocalStorage";

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

const buildAudioUrl = (reciter, surahId) => {
  const server = reciter?.moshaf?.[0]?.server;
  if (!server) return "";
  return `${server}${String(surahId).padStart(3, "0")}.mp3`;
};

export const AppProvider = ({ children }) => {
  const [reciters, setReciters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [letterFilter, setLetterFilter] = useState("");
  const [favorites, setFavorites] = useLocalStorage("quran-favorites", []);
  const [recentlyPlayed, setRecentlyPlayed] = useLocalStorage(
    "quran-recently-played",
    [],
  );
  const [theme, setTheme] = useLocalStorage("quran-theme", "dark");
  const [currentReciter, setCurrentReciter] = useState(null);
  const [currentSurah, setCurrentSurah] = useState(surahs[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.75);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioError, setAudioError] = useState("");
  const audioRef = useRef(new Audio());

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    const audio = audioRef.current;
    const handleTimeUpdate = () => setProgress(audio.currentTime);
    const handleDuration = () => setDuration(audio.duration || 0);
    const handleEnded = () => handleNext();
    const handleError = () =>
      setAudioError("تعذر تشغيل الملف الصوتي. حاول مرة أخرى.");

    audio.volume = volume;
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleDuration);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleDuration);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("error", handleError);
    };
  }, [volume]);

  useEffect(() => {
    const loadReciters = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          "https://mp3quran.net/api/v3/reciters?language=ar",
        );
        setReciters(response.data.reciters || []);
        setError("");
      } catch {
        setError("تعذر تحميل قائمة القراء. تحقق من اتصال الإنترنت.");
      } finally {
        setLoading(false);
      }
    };

    loadReciters();
  }, []);

  const saveRecentlyPlayed = (reciter, surah) => {
    if (!reciter || !surah) return;
    const item = {
      reciterId: reciter.id,
      reciterName: reciter.name,
      rewaya: reciter.moshaf?.[0]?.name || "",
      surahId: surah.id,
      surahName: surah.arabic,
      time: Date.now(),
    };
    const next = [
      item,
      ...recentlyPlayed.filter(
        (entry) =>
          !(
            entry.reciterId === item.reciterId && entry.surahId === item.surahId
          ),
      ),
    ].slice(0, 8);
    setRecentlyPlayed(next);
  };

  const playTrack = (reciter, surah) => {
    if (!reciter || !surah) return;
    const source = buildAudioUrl(reciter, surah.id);
    if (!source) return;

    const audio = audioRef.current;
    if (audio.src !== source) {
      audio.src = source;
      audio.load();
    }

    audio
      .play()
      .then(() => {
        setIsPlaying(true);
        setCurrentReciter(reciter);
        setCurrentSurah(surah);
        saveRecentlyPlayed(reciter, surah);
        setAudioError("");
      })
      .catch(() => {
        setAudioError("يرجى السماح بتشغيل الصوت في المتصفح.");
      });
  };

  const pauseTrack = () => {
    audioRef.current.pause();
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      pauseTrack();
    } else if (currentReciter && currentSurah) {
      playTrack(currentReciter, currentSurah);
    }
  };

  const seek = (time) => {
    audioRef.current.currentTime = time;
    setProgress(time);
  };

  const setAudioVolume = (value) => {
    const normalized = Math.max(0, Math.min(1, value));
    setVolume(normalized);
    audioRef.current.volume = normalized;
  };

  const currentIndex = surahs.findIndex((item) => item.id === currentSurah?.id);

  const handleNext = () => {
    if (!currentReciter) return;
    const nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % surahs.length;
    playTrack(currentReciter, surahs[nextIndex]);
  };

  const handlePrev = () => {
    if (!currentReciter) return;
    const prevIndex = currentIndex <= 0 ? surahs.length - 1 : currentIndex - 1;
    playTrack(currentReciter, surahs[prevIndex]);
  };

  const toggleFavorite = (reciterId) => {
    setFavorites((current) => {
      if (current.includes(reciterId)) {
        return current.filter((id) => id !== reciterId);
      }
      return [...current, reciterId];
    });
  };

  const sortedLetters = useMemo(() => {
    const letters = new Set(
      reciters.map((reciter) => reciter.letter).filter(Boolean),
    );
    return Array.from(letters).sort((a, b) => a.localeCompare(b, "ar"));
  }, [reciters]);

  const filteredReciters = useMemo(() => {
    return reciters.filter((reciter) => {
      const text =
        `${reciter.name} ${reciter.moshaf?.[0]?.name || ""}`.toLowerCase();
      const searchMatch = text.includes(search.trim().toLowerCase());
      const letterMatch = !letterFilter || reciter.letter === letterFilter;
      return searchMatch && letterMatch;
    });
  }, [reciters, search, letterFilter]);

  const favoriteReciters = useMemo(() => {
    return reciters.filter((reciter) => favorites.includes(reciter.id));
  }, [reciters, favorites]);

  return (
    <AppContext.Provider
      value={{
        reciters,
        loading,
        error,
        search,
        setSearch,
        letterFilter,
        setLetterFilter,
        filteredReciters,
        sortedLetters,
        favorites,
        favoriteReciters,
        recentPlays: recentlyPlayed,
        theme,
        setTheme,
        currentReciter,
        currentSurah,
        isPlaying,
        volume,
        progress,
        duration,
        audioError,
        playTrack,
        pauseTrack,
        togglePlay,
        handleNext,
        handlePrev,
        seek,
        setAudioVolume,
        toggleFavorite,
        surahs,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
