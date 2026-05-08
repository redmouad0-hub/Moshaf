import { Link, NavLink, Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import { useAppContext } from "../context/AppContext";

const navItems = [
  { path: "/", label: "الرئيسية" },
  { path: "/favorites", label: "المفضلة" },
];

const Layout = () => {
  const { theme, setTheme } = useAppContext();
  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <div className="min-h-screen bg-white text-slate-950 transition-colors duration-500 dark:bg-slate-950 dark:text-slate-100">
      <motion.header
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/95 backdrop-blur dark:border-slate-800/70 dark:bg-slate-950/95"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 text-right md:px-6">
          <Link
            to="/"
            className="group flex items-center gap-3 text-lg font-semibold text-slate-950 dark:text-white"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 via-cyan-400 to-sky-500 text-slate-950 shadow-panel">
              قران
            </span>
            <div>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                المصحف
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                مشغل القرآن التفاعلي
              </p>
            </div>
          </Link>

          <nav className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 md:gap-4">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 transition ${isActive ? "bg-slate-950 text-white shadow-md dark:bg-white dark:text-slate-950" : "hover:bg-slate-100 hover:text-slate-950 dark:hover:bg-slate-800/80 dark:hover:text-white"}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-full border border-slate-300 bg-slate-50 px-3 py-2 text-slate-700 transition hover:border-slate-400 hover:text-slate-950 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:text-white"
            >
              {theme === "dark" ? "النهار" : "الليل"}
            </button>
          </nav>
        </div>
      </motion.header>

      <main className="mx-auto max-w-7xl px-4 py-6 md:px-6 lg:px-8">
        <Outlet />
      </main>

      <AudioAnchor />
    </div>
  );
};

const AudioAnchor = () => {
  return <div className="h-32 md:h-28"></div>;
};

export default Layout;
