import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import { useTheme } from "@/app/providers/ThemeContext.jsx";

/* Sits directly on the sky, so it is always white. */
export default function Header() {
  const signedIn = useSelector((state) => state.auth.status);
  const { theme, toggleTheme } = useTheme();

  return (
      <nav aria-label="Main" className="relative z-20 flex h-[72px] items-center gap-10 px-5 md:px-8">
        <Link to="/" className="flex items-center gap-3 text-lg font-medium tracking-tight">
          <img src="/logo.webp" alt="" className="h-8 w-8 rounded-lg object-cover" />
          Timeline
        </Link>

        <div className="hidden gap-7 text-sm text-white/85 lg:flex">
          <a href="/#product" className="hover:text-white">Product</a>
          <a href="/#features" className="hover:text-white">Features</a>
          <a href="/#sharing" className="hover:text-white">Sharing</a>
        </div>

        <div className="ml-auto flex items-center gap-2 text-sm font-medium">
          <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="grid h-10 w-10 place-items-center rounded-lg transition-colors hover:bg-white/10 cursor-pointer"
          >
            <i className={`bi ${theme === "dark" ? "bi-sun" : "bi-moon-stars"}`} />
          </button>
          {!signedIn && (
              <Link to="/login" className="hidden rounded-lg border border-white/30 px-4 py-2.5 transition-colors hover:bg-white/10 sm:block">
                Log in
              </Link>
          )}
          <Link
              to={signedIn ? "/dashboard" : "/signup"}
              className="whitespace-nowrap rounded-lg bg-white px-4 py-2.5 text-[#0B0B0F] transition-colors hover:bg-white/90"
          >
            {signedIn ? "Open my calendars" : "Start free"}
          </Link>
        </div>
      </nav>
  );
}
