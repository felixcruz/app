import { useState } from 'react';
import {
  denominaciones as denomData,
  metodosPagoConfig as mpConfigData,
  parametrosSistema as paramsData,
} from '../../data/mock';
import type { Denominacion, MetodoPagoConfig, ParametroSistema } from '../../types';

export default function ConfiguracionPage() {
  const [denominaciones, setDenominaciones] = useState<Denominacion[]>(denomData);
  const [metodosPago, setMetodosPago] = useState<MetodoPagoConfig[]>(mpConfigData);
  const [parametros, setParametros] = useState<ParametroSistema[]>(paramsData);
  const [editingParam, setEditingParam] = useState<string | null>(null);
  const [editParamValue, setEditParamValue] = useState('');

  const handleToggleDenom = (id: string) => {
    setDenominaciones((prev) =>
      prev.map((d) => (d.id === id ? { ...d, activa: !d.activa } : d))
    );
  };

  const handleToggleMetodo = (id: string) => {
    setMetodosPago((prev) =>
      prev.map((m) => (m.id === id ? { ...m, activo: !m.activo } : m))
    );
  };

  const handleEditParam = (param: ParametroSistema) => {
    setEditingParam(param.id);
    setEditParamValue(param.valor);
  };

  const handleSaveParam = (id: string) => {
    setParametros((prev) =>
      prev.map((p) => (p.id === id ? { ...p, valor: editParamValue } : p))
    );
    setEditingParam(null);
  };

  return (
    <>
      {/* Denominaciones */}
      <div className="config-section">
        <div className="card">
          <div className="card-header">
            <h3>Denominaciones de Efectivo</h3>
          </div>
          <div className="card-body">
            <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 16 }}>
              Controla cuales denominaciones estan disponibles para el conteo de efectivo durante el cuadre.
            </p>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Tipo</th>
                    <th>Valor</th>
                    <th>Activa</th>
                  </tr>
                </thead>
                <tbody>
                  {denominaciones.map((d) => (
                    <tr key={d.id}>
                      <td style={{ textTransform: 'capitalize' }}>{d.tipo}</td>
                      <td>${d.valor >= 1 ? d.valor.toFixed(0) : d.valor.toFixed(2)}</td>
                      <td>
                        <button
                          className={`toggle${d.activa ? ' active' : ''}`}
                          onClick={() => handleToggleDenom(d.id)}
                          aria-label={`Toggle ${d.valor}`}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Metodos de Pago */}
      <div className="config-section">
        <div className="card">
          <div className="card-header">
            <h3>Metodos de Pago</h3>
          </div>
          <div className="card-body">
            <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 16 }}>
              Define cuales metodos de pago estan activos y requieren detalle durante la conciliacion.
            </p>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Metodo</th>
                    <th>Tipo de Entrada</th>
                    <th>Requiere Detalle</th>
                    <th>Activo</th>
                  </tr>
                </thead>
                <tbody>
                  {metodosPago.map((mp) => (
                    <tr key={mp.id}>
                      <td><strong>{mp.nombre}</strong></td>
                      <td>
                        <span style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
                          {mp.tipoEntrada === 'denominacion'
                            ? 'Conteo por denominacion'
                            : mp.tipoEntrada === 'entradas_multiples'
                              ? 'Entradas multiples'
                              : 'Monto unico'}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${mp.requiereDetalle ? 'badge-activa' : 'badge-inactiva'}`}>
                          {mp.requiereDetalle ? 'Si' : 'No'}
                        </span>
                      </td>
                      <td>
                        <button
                          className={`toggle${mp.activo ? ' active' : ''}`}
                          onClick={() => handleToggleMetodo(mp.id)}
                          aria-label={`Toggle ${mp.nombre}`}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Parametros del Sistema */}
      <div className="config-section">
        <div className="card">
          <div className="card-header">
            <h3>Parametros del Sistema</h3>
          </div>
          <div className="card-body">
            <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 16 }}>
              Reglas operacionales que afectan el comportamiento de la conciliacion.
            </p>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Parametro</th>
                    <th>Valor</th>
                    <th>Descripcion</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {parametros.map((p) => (
                    <tr key={p.id}>
                      <td><strong style={{ fontFamily: 'monospace', fontSize: 12 }}>{p.clave}</strong></td>
                      <td>
                        {editingParam === p.id ? (
                          <input
                            className="form-input form-input-sm"
                            value={editParamValue}
                            onChange={(e) => setEditParamValue(e.target.value)}
                            autoFocus
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handleSaveParam(p.id);
                              if (e.key === 'Escape') setEditingParam(null);
                            }}
                          />
                        ) : (
                          <span style={{ fontFamily: 'monospace', fontSize: 13 }}>{p.valor}</span>
                        )}
                      </td>
                      <td style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
                        {p.descripcion}
                      </td>
                      <td>
                        {editingParam === p.id ? (
                          <div style={{ display: 'flex', gap: 4 }}>
                            <button className="btn btn-sm btn-primary" onClick={() => handleSaveParam(p.id)}>
                              Guardar
                            </button>
                            <button className="btn btn-sm btn-secondary" onClick={() => setEditingParam(null)}>
                              Cancelar
                            </button>
                          </div>
                        ) : (
                          <button className="btn btn-sm btn-secondary" onClick={() => handleEditParam(p)}>
                            Editar
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
