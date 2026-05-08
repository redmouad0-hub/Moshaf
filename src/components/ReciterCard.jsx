import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAppContext } from "../context/AppContext";

const ReciterCard = ({ reciter }) => {
  const { playTrack, toggleFavorite, favorites, surahs } = useAppContext();
  const isFavorite = favorites.includes(reciter.id);
  const rewaya = reciter.moshaf?.[0]?.name || "رواية غير محددة";

  return (
    <motion.article
      layout
      whileHover={{ y: -4 }}
      className="group rounded-[28px] border border-slate-200/70 bg-slate-50/80 p-5 shadow-panel transition duration-300 dark:border-slate-800/70 dark:bg-slate-900/80"
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm text-emerald-600 dark:text-emerald-300">
              رقم القارئ {reciter.id}
            </p>
            <h3 className="mt-2 text-xl font-semibold text-slate-950 dark:text-white">
              {reciter.name}
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {rewaya}
            </p>
          </div>
          <button
            type="button"
            onClick={() => toggleFavorite(reciter.id)}
            className={`rounded-full border px-3 py-2 text-sm transition ${isFavorite ? "border-emerald-400 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300" : "border-slate-300 text-slate-600 hover:border-slate-400 hover:text-slate-950 dark:border-slate-700 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white"}`}
          >
            {isFavorite ? "مفضل" : "أضف"}
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => playTrack(reciter, surahs[0])}
            className="rounded-2xl bg-gradient-to-r from-cyan-500 to-sky-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90"
          >
            تشغيل أول سورة
          </button>
          <Link
            to={`/reciter/${reciter.id}`}
            className="rounded-2xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:text-slate-950 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:text-white"
          >
            تفاصيل القارئ
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default ReciterCard;
