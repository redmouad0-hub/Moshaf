import { motion } from "framer-motion";
import { useAppContext } from "../context/AppContext";

const SurahList = ({ reciter }) => {
  const { surahs, currentSurah, currentReciter, playTrack } = useAppContext();
  const activeReciter = reciter || currentReciter;

  return (
    <section className="rounded-[32px] border border-slate-200/70 bg-slate-50/80 p-6 shadow-panel dark:border-slate-800/70 dark:bg-slate-900/80">
      <div className="mb-6 flex flex-col gap-3 text-right md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-emerald-600 dark:text-emerald-300">
            جميع السور
          </p>
          <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
            114 سورة من القرآن الكريم
          </h2>
        </div>
        <p className="max-w-xl text-sm text-slate-500 dark:text-slate-400">
          اختر قارئًا أعلى الصفحة لبدء تشغيل أي سورة مباشرة من القائمة. أو اذهب
          إلى صفحة القارئ لتجربة التلاوة كاملة.
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {surahs.map((surah) => {
          const isActive = currentSurah?.id === surah.id && activeReciter;
          return (
            <motion.button
              key={surah.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => activeReciter && playTrack(activeReciter, surah)}
              disabled={!activeReciter}
              className={`group flex items-center justify-between gap-3 rounded-3xl border px-4 py-4 text-right transition ${activeReciter ? "border-slate-300 bg-slate-50 hover:border-cyan-400 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950/80 dark:hover:border-cyan-400 dark:hover:bg-slate-900" : "cursor-not-allowed border-slate-200 bg-slate-100/60 text-slate-400 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-500"}`}
            >
              <div>
                <p className="text-base font-semibold text-slate-950 dark:text-white">
                  {surah.arabic}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {surah.english}
                </p>
              </div>
              <span
                className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl text-sm font-semibold ${isActive ? "bg-emerald-400 text-slate-950" : "bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-300"} `}
              >
                {surah.id}
              </span>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
};

export default SurahList;
