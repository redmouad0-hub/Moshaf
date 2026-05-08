import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="rounded-[32px] border border-slate-200/70 bg-slate-50/80 p-10 text-right shadow-panel dark:border-slate-800/70 dark:bg-slate-900/80">
      <p className="text-sm text-emerald-600 dark:text-emerald-300">خطأ 404</p>
      <h1 className="mt-4 text-4xl font-semibold text-slate-950 dark:text-white">
        عذرًا، الصفحة غير موجودة
      </h1>
      <p className="mt-3 max-w-2xl text-slate-500 dark:text-slate-400">
        قد يكون الرابط الذي فتحته غير صحيح أو تم نقله.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90"
      >
        العودة إلى الصفحة الرئيسية
      </Link>
    </div>
  );
};

export default NotFound;
