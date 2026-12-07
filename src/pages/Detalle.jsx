import { useParams, Link } from 'react-router';
import { useFetch } from '../hooks/useFetch';
import Spinner from '../componentes/Spinner';

export default function Detalle() {
  const { id } = useParams();
  const { data: char, loading, error } = useFetch(`/character/${id}`);

  if (loading) return <Spinner />;
  if (error) return <p className="text-red-400 text-center">{error}</p>;

  return (
    <div className="max-w-3xl mx-auto">
      <Link to="/personajes" className="text-emerald-400 text-sm font-medium hover:underline">
        &larr; Volver al registro
      </Link>

      <div className="bg-slate-900 mt-4 rounded-2xl overflow-hidden border border-slate-800 md:flex shadow-xl">
        <img src={char.image} alt={char.name} className="w-full md:w-80 object-cover" />
        <div className="p-8 flex flex-col justify-center space-y-3">
          <span className="text-xs uppercase font-bold text-emerald-400">ID #{char.id}</span>
          <h1 className="text-3xl font-extrabold text-white">{char.name}</h1>
          <p className="text-slate-300"><strong className="text-slate-400">Estado:</strong> {char.status}</p>
          <p className="text-slate-300"><strong className="text-slate-400">Especie:</strong> {char.species}</p>
          <p className="text-slate-300"><strong className="text-slate-400">Género:</strong> {char.gender}</p>
          <p className="text-slate-300"><strong className="text-slate-400">Origen:</strong> {char.origin?.name}</p>
          <p className="text-slate-300"><strong className="text-slate-400">Ubicación:</strong> {char.location?.name}</p>
          <p className="text-slate-300"><strong className="text-slate-400">Episodios:</strong> {char.episode?.length}</p>
        </div>
      </div>
    </div>
  );
}
