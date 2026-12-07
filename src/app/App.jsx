import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import MainLayout from '../componentes/MainLayout.jsx';
import Spinner from '../componentes/Spinner.jsx';

const Home = lazy(() => import('../pages/Home.jsx'));
const Personajes = lazy(() => import('../pages/Personajes.jsx'));
const Detalle = lazy(() => import('../pages/Detalle.jsx'));
const Login = lazy(() => import('../pages/Login.jsx'));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Spinner />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/personajes" element={<Personajes />} />
            <Route path="/detalle/:id" element={<Detalle />} />
            <Route path="/login" element={<Login />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
