import { motion } from "framer-motion";
import { useAppContext } from "../context/AppContext";

const formatTime = (seconds) => {
  if (!seconds || Number.isNaN(seconds)) return "00:00";
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
};

const AudioPlayer = () => {
  const {
    currentReciter,
    currentSurah,
    isPlaying,
    progress,
    duration,
    volume,
    togglePlay,
    handleNext,
    handlePrev,
    seek,
    setAudioVolume,
    audioError,
  } = useAppContext();

  const progressPercent = duration
    ? Math.min(100, (progress / duration) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200/90 bg-white/95 backdrop-blur-md dark:border-slate-800/90 dark:bg-slate-950/95 px-4 py-4 md:px-6"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 text-right">
        <div className="flex flex-col gap-4 rounded-[36px] border border-slate-200/80 bg-slate-50/90 p-4 shadow-panel dark:border-slate-800/80 dark:bg-slate-900/90 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              مشغل القرآن
            </p>
            <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
              {currentReciter
                ? `${currentReciter.name} — ${currentSurah?.arabic || "اختر سورة"}`
                : "لا يوجد مقطع مشغل حاليا"}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {currentReciter
                ? currentReciter.moshaf?.[0]?.name
                : "اختر قارئًا لتشغيل الصوت"}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                className="rounded-2xl border border-slate-300 bg-slate-100 px-4 py-3 text-slate-950 transition hover:border-cyan-400 dark:border-slate-700 dark:bg-slate-800/90 dark:text-white"
              >
                ⏮
              </button>
              <button
                type="button"
                onClick={togglePlay}
                className="rounded-3xl bg-gradient-to-r from-cyan-500 to-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-95"
              >
                {isPlaying ? "إيقاف" : "تشغيل"}
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="rounded-2xl border border-slate-300 bg-slate-100 px-4 py-3 text-slate-950 transition hover:border-cyan-400 dark:border-slate-700 dark:bg-slate-800/90 dark:text-white"
              >
                ⏭
              </button>
            </div>

            <div className="flex min-w-[220px] flex-col gap-2">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>{formatTime(progress)}</span>
                <span>{formatTime(duration)}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-2 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 transition-all duration-200"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 rounded-[28px] border border-slate-200/80 bg-slate-50/90 p-4 text-right dark:border-slate-800/80 dark:bg-slate-900/90 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              مستوى الصوت
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-500">
              {Math.round(volume * 100)}%
            </p>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(event) => setAudioVolume(Number(event.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-cyan-400 dark:bg-slate-800"
          />
        </div>

        {audioError && (
          <p className="rounded-3xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
            {audioError}
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default AudioPlayer;
