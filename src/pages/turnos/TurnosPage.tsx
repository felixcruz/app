import { useState, useMemo } from 'react';
import { turnos as turnosData, tiendas } from '../../data/mock';
import { formatDate } from '../../utils/format';
import type { Turno, EstadoTurno } from '../../types';

export default function TurnosPage() {
  const [filterFecha, setFilterFecha] = useState('');
  const [filterTienda, setFilterTienda] = useState('');
  const [filterEstado, setFilterEstado] = useState<EstadoTurno | ''>('');
  const [selectedTurno, setSelectedTurno] = useState<Turno | null>(null);

  const filtered = useMemo(() => {
    return turnosData.filter((t) => {
      if (filterFecha && t.fecha !== filterFecha) return false;
      if (filterTienda && t.tiendaId !== filterTienda) return false;
      if (filterEstado && t.estado !== filterEstado) return false;
      return true;
    });
  }, [filterFecha, filterTienda, filterEstado]);

  return (
    <>
      {/* Filters */}
      <div className="filters-bar">
        <div className="form-group">
          <label className="form-label">Fecha</label>
          <input
            type="date"
            className="form-input"
            value={filterFecha}
            onChange={(e) => setFilterFecha(e.target.value)}
          />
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
              <option key={t.id} value={t.id}>{t.nombre}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Estado</label>
          <select
            className="form-select"
            value={filterEstado}
            onChange={(e) => setFilterEstado(e.target.value as EstadoTurno | '')}
          >
            <option value="">Todos</option>
            <option value="Abierto">Abierto</option>
            <option value="Cerrado">Cerrado</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Tienda</th>
                <th>Tipo</th>
                <th>Hora Apertura</th>
                <th>Hora Cierre</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-state">
                      <p>No se encontraron turnos con los filtros seleccionados.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((turno) => (
                  <tr key={turno.id}>
                    <td>{formatDate(turno.fecha)}</td>
                    <td>{turno.tiendaNombre}</td>
                    <td>{turno.tipo}</td>
                    <td>{turno.horaApertura}</td>
                    <td>{turno.horaCierre || '--'}</td>
                    <td>
                      <span className={`badge badge-${turno.estado.toLowerCase()}`}>
                        {turno.estado}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-secondary"
                        onClick={() => setSelectedTurno(turno)}
                      >
                        Ver
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedTurno && (
        <div className="modal-overlay" onClick={() => setSelectedTurno(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Detalle del Turno</h3>
              <button
                className="btn btn-sm btn-secondary btn-icon"
                onClick={() => setSelectedTurno(null)}
              >
                X
              </button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div className="detail-item">
                  <label>Fecha</label>
                  <span>{formatDate(selectedTurno.fecha)}</span>
                </div>
                <div className="detail-item">
                  <label>Tienda</label>
                  <span>{selectedTurno.tiendaNombre}</span>
                </div>
                <div className="detail-item">
                  <label>Tipo</label>
                  <span>{selectedTurno.tipo}</span>
                </div>
                <div className="detail-item">
                  <label>Hora de Apertura</label>
                  <span>{selectedTurno.horaApertura}</span>
                </div>
                <div className="detail-item">
                  <label>Hora de Cierre</label>
                  <span>{selectedTurno.horaCierre || 'Pendiente'}</span>
                </div>
                <div className="detail-item">
                  <label>Estado</label>
                  <span className={`badge badge-${selectedTurno.estado.toLowerCase()}`}>
                    {selectedTurno.estado}
                  </span>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setSelectedTurno(null)}>
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
