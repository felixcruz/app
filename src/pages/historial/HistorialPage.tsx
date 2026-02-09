import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { historial as historialData, tiendas } from '../../data/mock';
import { formatCurrency, formatDate } from '../../utils/format';
import type { ResultadoCuadre } from '../../types';

export default function HistorialPage() {
  const navigate = useNavigate();
  const [filterFechaDesde, setFilterFechaDesde] = useState('');
  const [filterFechaHasta, setFilterFechaHasta] = useState('');
  const [filterCajera, setFilterCajera] = useState('');
  const [filterTienda, setFilterTienda] = useState('');
  const [filterResultado, setFilterResultado] = useState<ResultadoCuadre | ''>('');

  const filtered = useMemo(() => {
    return historialData.filter((h) => {
      if (filterFechaDesde && h.fecha < filterFechaDesde) return false;
      if (filterFechaHasta && h.fecha > filterFechaHasta) return false;
      if (filterCajera && `${h.cajeraNombre} ${h.cajeraApellido}` !== filterCajera) return false;
      if (filterTienda && h.tiendaNombre !== filterTienda) return false;
      if (filterResultado && h.resultado !== filterResultado) return false;
      return true;
    });
  }, [filterFechaDesde, filterFechaHasta, filterCajera, filterTienda, filterResultado]);

  const uniqueCajeras = Array.from(
    new Set(historialData.map((h) => `${h.cajeraNombre} ${h.cajeraApellido}`))
  );

  return (
    <>
      {/* Filters */}
      <div className="filters-bar">
        <div className="form-group">
          <label className="form-label">Fecha Desde</label>
          <input
            type="date"
            className="form-input"
            value={filterFechaDesde}
            onChange={(e) => setFilterFechaDesde(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Fecha Hasta</label>
          <input
            type="date"
            className="form-input"
            value={filterFechaHasta}
            onChange={(e) => setFilterFechaHasta(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Cajera</label>
          <select
            className="form-select"
            value={filterCajera}
            onChange={(e) => setFilterCajera(e.target.value)}
          >
            <option value="">Todas</option>
            {uniqueCajeras.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Tienda</label>
          <select
            className="form-select"
            value={filterTienda}
            onChange={(e) => setFilterTienda(e.target.value)}
          >
            <option value="">Todas</option>
            {tiendas.map((t) => (
              <option key={t.id} value={t.nombre}>{t.nombre}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Resultado</label>
          <select
            className="form-select"
            value={filterResultado}
            onChange={(e) => setFilterResultado(e.target.value as ResultadoCuadre | '')}
          >
            <option value="">Todos</option>
            <option value="Satisfactorio">Satisfactorio</option>
            <option value="Faltante">Faltante</option>
            <option value="Sobrante">Sobrante</option>
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-value">{filtered.length}</div>
          <div className="stat-label">Total Registros</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--color-success)' }}>
            {filtered.filter((h) => h.resultado === 'Satisfactorio').length}
          </div>
          <div className="stat-label">Satisfactorios</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--color-danger)' }}>
            {filtered.filter((h) => h.resultado === 'Faltante').length}
          </div>
          <div className="stat-label">Faltantes</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--color-warning)' }}>
            {filtered.filter((h) => h.resultado === 'Sobrante').length}
          </div>
          <div className="stat-label">Sobrantes</div>
        </div>
      </div>

      {/* Table */}
      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Cajera</th>
                <th>Tienda</th>
                <th>Turno</th>
                <th>Resultado</th>
                <th className="numeric">Diferencia</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-state">
                      <p>No se encontraron registros con los filtros seleccionados.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((entry) => (
                  <tr key={entry.id}>
                    <td>{formatDate(entry.fecha)}</td>
                    <td><strong>{entry.cajeraNombre} {entry.cajeraApellido}</strong></td>
                    <td>{entry.tiendaNombre}</td>
                    <td>{entry.turnoTipo}</td>
                    <td>
                      <span className={`badge badge-${entry.resultado.toLowerCase()}`}>
                        {entry.resultado}
                      </span>
                    </td>
                    <td className="numeric">
                      <span className={
                        entry.diferencia === 0
                          ? 'difference-zero'
                          : entry.diferencia > 0
                            ? 'difference-positive'
                            : 'difference-negative'
                      }>
                        {formatCurrency(entry.diferencia)}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-secondary"
                        onClick={() => navigate(`/cuadre-de-caja/${entry.cuadreId}`)}
                      >
                        Ver Detalle
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
