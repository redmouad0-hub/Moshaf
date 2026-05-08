import { motion } from "framer-motion";
import { useAppContext } from "../context/AppContext";
import ReciterCard from "../components/ReciterCard";
import SurahList from "../components/SurahList";

const Home = () => {
  const {
    filteredReciters,
    loading,
    error,
    search,
    setSearch,
    letterFilter,
    setLetterFilter,
    sortedLetters,
    favoriteReciters,
    recentPlays,
    currentReciter,
  } = useAppContext();

  return (
    <div className="space-y-8">
      <section className="rounded-[40px] border border-slate-200/70 bg-gradient-to-br from-slate-50/80 to-white/90 p-6 shadow-panel text-right backdrop-blur-xl dark:border-slate-800/70 dark:bg-gradient-to-br dark:from-slate-900/80 dark:to-slate-950/90 md:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-4">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-cyan-600 dark:text-cyan-400">
              منصة التلاوة
            </p>
            <h1 className="text-4xl font-semibold text-slate-950 dark:text-white sm:text-5xl">
              استمع إلى القرآن الكريم مع أفضل القرّاء
            </h1>
            <p className="max-w-xl text-slate-600 dark:text-slate-300">
              استكشف القراء، تصفح السور، واستمتع بتجربة صوتية متكاملة مع وضع
              النهار والليل، مشغل ثابت، ومفضلة شخصية.
            </p>
          </div>

          <div className="grid gap-3 rounded-[32px] border border-slate-200/70 bg-slate-50/80 p-5 text-right shadow-panel dark:border-slate-800/70 dark:bg-slate-950/80 sm:max-w-sm">
            <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-300">
              آخر قارئ محدد
            </p>
            <p className="text-lg font-semibold text-slate-950 dark:text-white">
              {currentReciter?.name || "اختر قارئًا لتبدأ"}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {currentReciter?.moshaf?.[0]?.name ||
                "التطبيق يحفظ آخر اختيار تلقائيًا"}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-[1.5fr_1fr]">
          <label className="block text-sm text-slate-600 dark:text-slate-300">
            <span className="mb-2 block">بحث عن قارئ أو رواية</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="ابحث باسم القارئ أو الرواية..."
              className="w-full rounded-3xl border border-slate-200/80 bg-slate-50/90 px-4 py-3 text-slate-950 outline-none transition focus:border-cyan-400 dark:border-slate-800/80 dark:bg-slate-950/90 dark:text-slate-100"
            />
          </label>

          <div className="rounded-3xl border border-slate-200/80 bg-slate-50/90 p-4 dark:border-slate-800/80 dark:bg-slate-950/90">
            <p className="text-sm font-semibold text-slate-950 dark:text-white">
              تصفية حسب الحرف
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setLetterFilter("")}
                className={`rounded-full border px-4 py-2 text-sm transition ${letterFilter ? "border-slate-300 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800" : "bg-cyan-500 text-slate-950"}`}
              >
                الكل
              </button>
              {sortedLetters.map((letter) => (
                <button
                  key={letter}
                  type="button"
                  onClick={() => setLetterFilter(letter)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${letterFilter === letter ? "bg-slate-200 text-slate-950 dark:bg-slate-200 dark:text-slate-950" : "border-slate-300 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"}`}
                >
                  {letter}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-5 text-right">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-emerald-600 dark:text-emerald-300">
              القراء
            </p>
            <h2 className="text-3xl font-semibold text-slate-950 dark:text-white">
              القارئون المتاحون
            </h2>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            تم العثور على {filteredReciters.length} قارئ
          </p>
        </div>

        {loading ? (
          <div className="rounded-[32px] border border-slate-200/70 bg-slate-50/80 p-10 text-center text-slate-600 dark:border-slate-800/70 dark:bg-slate-900/80 dark:text-slate-300">
            جارٍ تحميل القراء...
          </div>
        ) : error ? (
          <div className="rounded-[32px] border border-rose-500/40 bg-rose-500/10 p-8 text-right text-rose-700 dark:text-rose-200">
            {error}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredReciters.map((reciter) => (
              <ReciterCard key={reciter.id} reciter={reciter} />
            ))}
          </div>
        )}
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_0.8fr]">
        <div className="space-y-4 rounded-[32px] border border-slate-200/70 bg-slate-50/80 p-6 shadow-panel dark:border-slate-800/70 dark:bg-slate-900/80">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-emerald-600 dark:text-emerald-300">
                آخر التفاعلات
              </p>
              <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
                تم الاستماع إليه مؤخراً
              </h2>
            </div>
          </div>

          {recentPlays.length === 0 ? (
            <p className="text-slate-500 dark:text-slate-400">
              سيظهر هنا آخر السور التي استمعت إليها بعد التشغيل.
            </p>
          ) : (
            <div className="space-y-3">
              {recentPlays.map((item) => (
                <div
                  key={`${item.reciterId}-${item.surahId}`}
                  className="rounded-3xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800/80 dark:bg-slate-950/80"
                >
                  <p className="text-base font-semibold text-slate-950 dark:text-white">
                    {item.surahName}
                  </p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {item.reciterName} — {item.rewaya}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4 rounded-[32px] border border-slate-200/70 bg-slate-50/80 p-6 shadow-panel dark:border-slate-800/70 dark:bg-slate-900/80">
          <div>
            <p className="text-sm text-emerald-600 dark:text-emerald-300">
              المفضلة
            </p>
            <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">
              القراء المفضلون
            </h2>
          </div>
          {favoriteReciters.length === 0 ? (
            <p className="text-slate-500 dark:text-slate-400">
              أضف القراء إلى المفضلة لتجدهم بسهولة هنا.
            </p>
          ) : (
            <div className="grid gap-3">
              {favoriteReciters.slice(0, 4).map((reciter) => (
                <div
                  key={reciter.id}
                  className="rounded-3xl border border-slate-200/70 bg-slate-50/80 p-4 dark:border-slate-800/70 dark:bg-slate-950/80"
                >
                  <p className="font-semibold text-slate-950 dark:text-white">
                    {reciter.name}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {reciter.moshaf?.[0]?.name}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <SurahList reciter={currentReciter} />
    </div>
  );
};

export default Home;
