import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useAppContext } from "../context/AppContext";

const ReciterDetails = () => {
  const { id } = useParams();
  const { reciters, playTrack, toggleFavorite, favorites, surahs } =
    useAppContext();
  const reciter = reciters.find((item) => String(item.id) === id);

  if (!reciter) {
    return (
      <div className="rounded-[32px] border border-slate-200/70 bg-slate-50/80 p-8 text-right shadow-panel dark:border-slate-800/70 dark:bg-slate-900/80">
        <p className="text-lg font-semibold text-slate-950 dark:text-white">
          عذرًا، هذا القارئ غير موجود
        </p>
        <Link
          to="/"
          className="mt-4 inline-flex rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90"
        >
          العودة إلى الصفحة الرئيسية
        </Link>
      </div>
    );
  }

  const isFavorite = favorites.includes(reciter.id);
  const rewaya = reciter.moshaf?.[0]?.name || "رواية غير معروفة";

  return (
    <div className="space-y-8 text-right">
      <section className="rounded-[40px] border border-slate-200/70 bg-slate-50/90 p-6 shadow-panel dark:border-slate-800/70 dark:bg-slate-950/90 md:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3">
            <p className="text-sm text-emerald-600 dark:text-emerald-300">
              الصفحة الشخصية
            </p>
            <h1 className="text-4xl font-semibold text-slate-950 dark:text-white">
              {reciter.name}
            </h1>
            <p className="max-w-2xl text-slate-500 dark:text-slate-400">
              رواية: {rewaya}. قم بتشغيل أي سورة من القائمة أدناه أو اضغط على زر
              التشغيل لبدء تجربة تلاوة مريحة.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => playTrack(reciter, surahs[0])}
              className="rounded-3xl bg-gradient-to-r from-cyan-500 to-sky-500 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:opacity-95"
            >
              تشغيل أول سورة
            </button>
            <button
              type="button"
              onClick={() => toggleFavorite(reciter.id)}
              className={`rounded-3xl border px-6 py-4 text-sm font-semibold transition ${isFavorite ? "border-emerald-400 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300" : "border-slate-300 text-slate-700 hover:border-slate-400 hover:text-slate-950 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:text-white"}`}
            >
              {isFavorite ? "حذف من المفضلة" : "أضف إلى المفضلة"}
            </button>
          </div>
        </div>
      </section>

      <section className="rounded-[32px] border border-slate-200/70 bg-slate-50/80 p-6 shadow-panel dark:border-slate-800/70 dark:bg-slate-900/80">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-emerald-600 dark:text-emerald-300">
              سور القارئ
            </p>
            <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
              قائمة التشغيل
            </h2>
          </div>
          <Link
            to="/favorites"
            className="rounded-full border border-slate-300 px-4 py-2 text-sm text-slate-600 transition hover:border-cyan-400 hover:text-slate-950 dark:border-slate-700 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-white"
          >
            مشاهدة المفضلة
          </Link>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {surahs.map((surah) => (
            <motion.button
              key={surah.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => playTrack(reciter, surah)}
              className="group rounded-3xl border border-slate-200/90 bg-slate-50/80 p-4 text-right transition hover:border-cyan-400 hover:bg-slate-100 dark:border-slate-800/90 dark:bg-slate-950/80 dark:hover:border-cyan-400 dark:hover:bg-slate-900"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-semibold text-slate-950 dark:text-white">
                    {surah.arabic}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {surah.english}
                  </p>
                </div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-3xl bg-slate-200 text-sm font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-200">
                  {surah.id}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ReciterDetails;
