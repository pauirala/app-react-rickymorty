import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../hooks/useAuth.js';

export default function Login() {
  const [email, setEmail] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    login(email);
    navigate('/personajes');
  };

  return (
    <div className="max-w-md mx-auto bg-slate-900 p-8 rounded-2xl border border-slate-800 mt-8">
      <h2 className="text-2xl font-bold text-center text-white mb-2">Acceso a la Ciudadela</h2>
      <p className="text-xs text-slate-400 text-center mb-6">Identificate para registrar tu sesión</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-slate-300 mb-1">Correo interdimensional</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="rick.sanchez@citadel.org"
            className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-400"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-emerald-500 text-slate-950 py-2.5 rounded-lg font-bold hover:bg-emerald-400 transition"
        >
          Entrar al Portal
        </button>
      </form>
    </div>
  );
}
