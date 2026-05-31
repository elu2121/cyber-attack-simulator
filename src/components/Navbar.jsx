import { Link, useLocation } from 'react-router-dom';
import { FiShield, FiMoon, FiSun, FiHome } from 'react-icons/fi';

export default function Navbar({ dark, onToggleDark }) {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <nav className="sticky top-0 z-50 bg-gray-900 dark:bg-gray-950 border-b border-gray-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-green-400 font-bold text-lg hover:text-green-300 transition-colors">
          <FiShield className="text-xl" />
          <span className="hidden sm:inline">CyberSim Lab</span>
        </Link>

        <div className="flex items-center gap-3">
          {!isHome && (
            <Link
              to="/"
              className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors px-3 py-1.5 rounded-lg hover:bg-gray-700"
            >
              <FiHome /> Dashboard
            </Link>
          )}
          <button
            onClick={onToggleDark}
            aria-label="Toggle dark mode"
            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-700 transition-colors"
          >
            {dark ? <FiSun /> : <FiMoon />}
          </button>
        </div>
      </div>
    </nav>
  );
}
