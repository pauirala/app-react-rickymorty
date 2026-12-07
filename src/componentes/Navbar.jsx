import { Link } from 'react-router';
import { useAuth } from '../hooks/useAuth';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="bg-slate-900/95 backdrop-blur border-b border-emerald-500/30 sticky top-0 z-10">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-extrabold text-emerald-400 tracking-wider">
          PORTAL C-137
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link to="/" className="hover:text-emerald-400 transition">Inicio</Link>
          <Link to="/personajes" className="hover:text-emerald-400 transition">Personajes</Link>
          {user ? (
            <button
              onClick={logout}
              className="bg-red-600/90 text-white px-3 py-1.5 rounded-lg hover:bg-red-500 transition"
            >
              Salir ({user.name})
            </button>
          ) : (
            <Link
              to="/login"
              className="bg-emerald-500 text-slate-950 font-bold px-4 py-1.5 rounded-lg hover:bg-emerald-400 transition"
            >
              Acceso Ciudadela
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
