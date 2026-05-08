import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAppContext } from "../context/AppContext";

const Favorites = () => {
  const { favoriteReciters, playTrack, toggleFavorite, surahs } =
    useAppContext();

  return (
    <div className="space-y-8 text-right">
      <section className="rounded-[40px] border border-slate-200/70 bg-slate-50/90 p-8 shadow-panel dark:border-slate-800/70 dark:bg-slate-950/90">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-emerald-600 dark:text-emerald-300">
              المفضلة
            </p>
            <h1 className="text-4xl font-semibold text-slate-950 dark:text-white">
              قرّاءك المفضلون
            </h1>
          </div>
          <Link
            to="/"
            className="rounded-full border border-slate-300 px-5 py-3 text-sm text-slate-600 transition hover:border-cyan-400 hover:text-slate-950 dark:border-slate-700 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-white"
          >
            العودة للرئيسية
          </Link>
        </div>

        <p className="mt-3 max-w-2xl text-slate-500 dark:text-slate-400">
          يمكنك تشغيل أي قارئ من القائمة والتوجه إلى صفحة القارئ لمتابعة السور
          كلها.
        </p>
      </section>

      {favoriteReciters.length === 0 ? (
        <div className="rounded-[32px] border border-slate-200/70 bg-slate-50/80 p-8 shadow-panel dark:border-slate-800/70 dark:bg-slate-900/80">
          <p className="text-lg font-semibold text-slate-950 dark:text-white">
            لا توجد عناصر في المفضلة بعد
          </p>
          <p className="mt-3 text-slate-500 dark:text-slate-400">
            أضف القراء إلى المفضلة وستكون متاحة هنا للرجوع السريع.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {favoriteReciters.map((reciter) => (
            <motion.article
              key={reciter.id}
              whileHover={{ y: -4 }}
              className="rounded-[28px] border border-slate-200/70 bg-slate-50/80 p-5 shadow-panel dark:border-slate-800/70 dark:bg-slate-900/80"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-emerald-600 dark:text-emerald-300">
                    قارئ مفضل
                  </p>
                  <h2 className="mt-2 text-xl font-semibold text-slate-950 dark:text-white">
                    {reciter.name}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {reciter.moshaf?.[0]?.name}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleFavorite(reciter.id)}
                  className="rounded-full border border-rose-500 px-3 py-2 text-sm text-rose-600 dark:text-rose-300 transition hover:bg-rose-500/10"
                >
                  إزالة
                </button>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => playTrack(reciter, surahs[0])}
                  className="rounded-3xl bg-gradient-to-r from-cyan-500 to-sky-500 px-4 py-3 text-sm font-semibold text-slate-950"
                >
                  تشغيل أول سورة
                </button>
                <Link
                  to={`/reciter/${reciter.id}`}
                  className="rounded-3xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 text-center transition hover:border-slate-400 hover:text-slate-950 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:text-white"
                >
                  صفحة القارئ
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
