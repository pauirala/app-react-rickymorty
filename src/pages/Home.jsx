import { Link } from 'react-router';

export default function Home() {
  return (
    <section className="text-center py-20">
      <span className="text-xs uppercase tracking-widest text-emerald-400 font-bold">
        Dimensión C-137 • Archivo Oficial
      </span>
      <h1 className="text-4xl md:text-6xl font-extrabold text-white mt-3 mb-5">
        Explorador del Multiverso
      </h1>
      <p className="text-slate-400 max-w-xl mx-auto mb-8">
        Consultá expedientes de entidades interdimensionales utilizando React Router, Custom Hooks y arquitectura modular.
      </p>
      <Link
        to="/personajes"
        className="bg-emerald-500 text-slate-950 px-7 py-3.5 rounded-xl font-bold hover:bg-emerald-400 transition shadow-lg shadow-emerald-500/20"
      >
        Explorar Personajes
      </Link>
    </section>
  );
}
