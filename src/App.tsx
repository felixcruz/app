import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import CuadreDeCajaOverview from './pages/cuadre-de-caja/CuadreDeCajaOverview';
import CuadreDeCajaDetail from './pages/cuadre-de-caja/CuadreDeCajaDetail';
import CajerasPage from './pages/cajeras/CajerasPage';
import TurnosPage from './pages/turnos/TurnosPage';
import HistorialPage from './pages/historial/HistorialPage';
import ConfiguracionPage from './pages/configuracion/ConfiguracionPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Navigate to="/cuadre-de-caja" replace />} />
          <Route path="/cuadre-de-caja" element={<CuadreDeCajaOverview />} />
          <Route path="/cuadre-de-caja/:id" element={<CuadreDeCajaDetail />} />
          <Route path="/cajeras" element={<CajerasPage />} />
          <Route path="/turnos" element={<TurnosPage />} />
          <Route path="/historial" element={<HistorialPage />} />
          <Route path="/configuracion" element={<ConfiguracionPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
