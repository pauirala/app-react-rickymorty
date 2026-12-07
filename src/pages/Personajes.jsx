import { useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import CharacterCard from '../componentes/Card';
import Spinner from '../componentes/Spinner';

export default function Personajes() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const { data, loading, error } = useFetch(`/character?page=${page}&name=${search}`);

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPage(1); // Reinicia a página 1 al filtrar
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <h2 className="text-2xl font-bold text-white">Registro de Sujetos</h2>
        <input
          type="text"
          placeholder="Buscar por nombre (ej. Rick, Morty, Birdperson)..."
          value={search}
          onChange={handleSearch}
          className="w-full md:w-80 px-4 py-2.5 rounded-lg bg-slate-900 text-white border border-slate-700 focus:outline-none focus:border-emerald-400"
        />
      </div>

      {loading && <Spinner />}
      {error && (
        <p className="text-center text-red-400 py-12 bg-slate-900 rounded-xl border border-slate-800">
          No hay registros en esta realidad para "{search}".
        </p>
      )}

      {!loading && !error && data?.results && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {data.results.map((char) => (
              <CharacterCard key={char.id} character={char} />
            ))}
          </div>

          <div className="flex justify-center items-center gap-4 mt-10">
            <button
              disabled={!data.info?.prev}
              onClick={() => setPage((p) => p - 1)}
              className="px-4 py-2 rounded-lg bg-slate-800 disabled:opacity-40 hover:bg-slate-700"
            >
              Anterior
            </button>
            <span className="text-sm text-slate-400">
              Página {page} de {data.info?.pages}
            </span>
            <button
              disabled={!data.info?.next}
              onClick={() => setPage((p) => p + 1)}
              className="px-4 py-2 rounded-lg bg-slate-800 disabled:opacity-40 hover:bg-slate-700"
            >
              Siguiente
            </button>
          </div>
        </>
      )}
    </div>
  );
}
