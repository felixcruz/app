import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { cuadresDeCaja, turnos, tiendas, cajeras } from '../../data/mock';
import { formatCurrency, formatDate } from '../../utils/format';
import type { EstadoCuadre } from '../../types';

export default function CuadreDeCajaOverview() {
  const navigate = useNavigate();

  const [filters, setFilters] = useState({
    fecha: '2026-02-09',
    tienda: '',
    turno: '',
    estado: '' as EstadoCuadre | '',
    cajera: '',
  });

  const filtered = useMemo(() => {
    return cuadresDeCaja.filter((c) => {
      if (filters.fecha && c.fecha !== filters.fecha) return false;
      if (filters.tienda && c.tiendaId !== filters.tienda) return false;
      if (filters.turno && c.turnoId !== filters.turno) return false;
      if (filters.estado && c.estado !== filters.estado) return false;
      if (filters.cajera && c.cajeraId !== filters.cajera) return false;
      return true;
    });
  }, [filters]);

  const stats = useMemo(() => {
    const total = filtered.length;
    const abiertos = filtered.filter((c) => c.estado === 'Abierto').length;
    const cerrados = filtered.filter((c) => c.estado === 'Cerrado').length;
    const cuadrados = filtered.filter((c) => c.estado === 'Cuadrado').length;
    return { total, abiertos, cerrados, cuadrados };
  }, [filtered]);

  return (
    <>
      {/* Filters */}
      <div className="filters-bar">
        <div className="form-group">
          <label className="form-label">Fecha</label>
          <input
            type="date"
            className="form-input"
            value={filters.fecha}
            onChange={(e) => setFilters({ ...filters, fecha: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label className="form-label">Tienda</label>
          <select
            className="form-select"
            value={filters.tienda}
            onChange={(e) => setFilters({ ...filters, tienda: e.target.value })}
          >
            <option value="">Todas</option>
            {tiendas.map((t) => (
              <option key={t.id} value={t.id}>{t.nombre}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Turno</label>
          <select
            className="form-select"
            value={filters.turno}
            onChange={(e) => setFilters({ ...filters, turno: e.target.value })}
          >
            <option value="">Todos</option>
            {turnos.map((t) => (
              <option key={t.id} value={t.id}>
                {t.tiendaNombre} - {t.tipo} ({formatDate(t.fecha)})
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Estado</label>
          <select
            className="form-select"
            value={filters.estado}
            onChange={(e) => setFilters({ ...filters, estado: e.target.value as EstadoCuadre | '' })}
          >
            <option value="">Todos</option>
            <option value="Abierto">Abierto</option>
            <option value="Cerrado">Cerrado</option>
            <option value="Cuadrado">Cuadrado</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Cajera</label>
          <select
            className="form-select"
            value={filters.cajera}
            onChange={(e) => setFilters({ ...filters, cajera: e.target.value })}
          >
            <option value="">Todas</option>
            {cajeras.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre} {c.apellido}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Total Cajeras</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--color-info)' }}>{stats.abiertos}</div>
          <div className="stat-label">Abiertas</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: '#6b7280' }}>{stats.cerrados}</div>
          <div className="stat-label">Cerradas</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--color-success)' }}>{stats.cuadrados}</div>
          <div className="stat-label">Cuadradas</div>
        </div>
      </div>

      {/* Table */}
      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Cajera</th>
                <th>Caja</th>
                <th>Tienda</th>
                <th>Fecha</th>
                <th>Estado</th>
                <th>Resultado</th>
                <th className="numeric">Total Sistema</th>
                <th className="numeric">Total Contado</th>
                <th className="numeric">Diferencia</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={9}>
                    <div className="empty-state">
                      <p>No se encontraron registros con los filtros seleccionados.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((cuadre) => (
                  <tr
                    key={cuadre.id}
                    className="clickable-row"
                    onClick={() => navigate(`/cuadre-de-caja/${cuadre.id}`)}
                  >
                    <td>
                      <strong>{cuadre.cajeraNombre} {cuadre.cajeraApellido}</strong>
                    </td>
                    <td>{cuadre.cajaNumero}</td>
                    <td>{cuadre.tiendaNombre}</td>
                    <td>{formatDate(cuadre.fecha)}</td>
                    <td>
                      <span className={`badge badge-${cuadre.estado.toLowerCase()}`}>
                        {cuadre.estado}
                      </span>
                    </td>
                    <td>
                      {cuadre.resultado ? (
                        <span className={`badge badge-${cuadre.resultado.toLowerCase()}`}>
                          {cuadre.resultado}
                        </span>
                      ) : (
                        <span style={{ color: 'var(--color-text-light)' }}>--</span>
                      )}
                    </td>
                    <td className="numeric">{formatCurrency(cuadre.totalSistema)}</td>
                    <td className="numeric">
                      {cuadre.estado === 'Cuadrado'
                        ? formatCurrency(cuadre.totalContado)
                        : '--'}
                    </td>
                    <td className="numeric">
                      {cuadre.estado === 'Cuadrado' ? (
                        <span
                          className={
                            cuadre.diferencia === 0
                              ? 'difference-zero'
                              : cuadre.diferencia > 0
                                ? 'difference-positive'
                                : 'difference-negative'
                          }
                        >
                          {formatCurrency(cuadre.diferencia)}
                        </span>
                      ) : (
                        '--'
                      )}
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
