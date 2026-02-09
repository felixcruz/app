import { useState } from 'react';
import { cajeras as cajerasData } from '../../data/mock';
import type { Cajera } from '../../types';

export default function CajerasPage() {
  const [cajeras] = useState<Cajera[]>(cajerasData);
  const [filterActiva, setFilterActiva] = useState<'' | 'true' | 'false'>('');
  const [filterTienda, setFilterTienda] = useState('');
  const [selectedCajera, setSelectedCajera] = useState<Cajera | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [editForm, setEditForm] = useState({ cajaAsignada: '', activa: true });

  const tiendas = Array.from(new Set(cajeras.map((c) => c.tiendaNombre)));

  const filtered = cajeras.filter((c) => {
    if (filterActiva === 'true' && !c.activa) return false;
    if (filterActiva === 'false' && c.activa) return false;
    if (filterTienda && c.tiendaNombre !== filterTienda) return false;
    return true;
  });

  const handleViewDetail = (cajera: Cajera) => {
    setSelectedCajera(cajera);
    setEditMode(false);
  };

  const handleEdit = () => {
    if (!selectedCajera) return;
    setEditForm({ cajaAsignada: selectedCajera.cajaAsignada, activa: selectedCajera.activa });
    setEditMode(true);
  };

  const handleSave = () => {
    setEditMode(false);
    // In a real app, this would persist the changes
  };

  return (
    <>
      {/* Filters */}
      <div className="filters-bar">
        <div className="form-group">
          <label className="form-label">Estado</label>
          <select
            className="form-select"
            value={filterActiva}
            onChange={(e) => setFilterActiva(e.target.value as '' | 'true' | 'false')}
          >
            <option value="">Todas</option>
            <option value="true">Activas</option>
            <option value="false">Inactivas</option>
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
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Codigo</th>
                <th>Nombre</th>
                <th>Apellido</th>
                <th>Caja Asignada</th>
                <th>Tienda</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-state">
                      <p>No se encontraron cajeras con los filtros seleccionados.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((cajera) => (
                  <tr key={cajera.id}>
                    <td><strong>{cajera.codigo}</strong></td>
                    <td>{cajera.nombre}</td>
                    <td>{cajera.apellido}</td>
                    <td>{cajera.cajaAsignada}</td>
                    <td>{cajera.tiendaNombre}</td>
                    <td>
                      <span className={`badge badge-${cajera.activa ? 'activa' : 'inactiva'}`}>
                        {cajera.activa ? 'Activa' : 'Inactiva'}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-secondary"
                        onClick={() => handleViewDetail(cajera)}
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
      {selectedCajera && (
        <div className="modal-overlay" onClick={() => setSelectedCajera(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Detalle de Cajera</h3>
              <button
                className="btn btn-sm btn-secondary btn-icon"
                onClick={() => setSelectedCajera(null)}
              >
                X
              </button>
            </div>
            <div className="modal-body">
              {editMode ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div className="detail-item">
                    <label>Codigo</label>
                    <span>{selectedCajera.codigo}</span>
                  </div>
                  <div className="detail-item">
                    <label>Nombre</label>
                    <span>{selectedCajera.nombre} {selectedCajera.apellido}</span>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Caja Asignada</label>
                    <input
                      className="form-input"
                      value={editForm.cajaAsignada}
                      onChange={(e) => setEditForm({ ...editForm, cajaAsignada: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Estado</label>
                    <select
                      className="form-select"
                      value={String(editForm.activa)}
                      onChange={(e) => setEditForm({ ...editForm, activa: e.target.value === 'true' })}
                    >
                      <option value="true">Activa</option>
                      <option value="false">Inactiva</option>
                    </select>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div className="detail-item">
                    <label>Codigo</label>
                    <span>{selectedCajera.codigo}</span>
                  </div>
                  <div className="detail-item">
                    <label>Nombre</label>
                    <span>{selectedCajera.nombre} {selectedCajera.apellido}</span>
                  </div>
                  <div className="detail-item">
                    <label>Caja Asignada</label>
                    <span>{selectedCajera.cajaAsignada}</span>
                  </div>
                  <div className="detail-item">
                    <label>Tienda</label>
                    <span>{selectedCajera.tiendaNombre}</span>
                  </div>
                  <div className="detail-item">
                    <label>Estado</label>
                    <span className={`badge badge-${selectedCajera.activa ? 'activa' : 'inactiva'}`}>
                      {selectedCajera.activa ? 'Activa' : 'Inactiva'}
                    </span>
                  </div>
                </div>
              )}
            </div>
            <div className="modal-footer">
              {editMode ? (
                <>
                  <button className="btn btn-secondary" onClick={() => setEditMode(false)}>Cancelar</button>
                  <button className="btn btn-primary" onClick={handleSave}>Guardar</button>
                </>
              ) : (
                <>
                  <button className="btn btn-secondary" onClick={() => setSelectedCajera(null)}>Cerrar</button>
                  <button className="btn btn-primary" onClick={handleEdit}>Editar</button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
