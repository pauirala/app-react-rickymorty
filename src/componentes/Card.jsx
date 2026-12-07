import { Link } from 'react-router';

export default function Card({ character }) {
  const statusColor =
    character.status === 'Alive' ? 'bg-emerald-400' :
    character.status === 'Dead' ? 'bg-red-500' : 'bg-slate-400';

  return (
    <article className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800 hover:border-emerald-500/50 transition flex flex-col justify-between shadow-lg">
      <img
        src={character.image}
        alt={character.name}
        className="w-full h-56 object-cover"
      />
      <div className="p-4 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="text-lg font-bold text-white truncate">{character.name}</h3>
          <div className="flex items-center gap-2 mt-1 text-xs text-slate-300">
            <span className={`w-2.5 h-2.5 rounded-full ${statusColor}`}></span>
            <span>{character.status} — {character.species}</span>
          </div>
        </div>
        <Link
          to={`/detalle/${character.id}`}
          className="mt-4 block text-center text-sm font-semibold bg-slate-800 text-emerald-400 py-2 rounded-lg hover:bg-emerald-500 hover:text-slate-950 transition"
        >
          Ver expediente
        </Link>
      </div>
    </article>
  );
}
