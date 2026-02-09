import { useState, useMemo, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { cuadresDeCaja, denominaciones } from '../../data/mock';
import { formatCurrency, formatDate } from '../../utils/format';
import type { ConteoEfectivo, EntryCheque, ResultadoCuadre } from '../../types';

export default function CuadreDeCajaDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const cuadre = cuadresDeCaja.find((c) => c.id === id);

  const [activeTab, setActiveTab] = useState(0);
  const [montosPago, setMontosPago] = useState<Record<string, number>>(() => {
    if (!cuadre) return {};
    const initial: Record<string, number> = {};
    cuadre.metodosPago.forEach((mp) => {
      initial[mp.id] = mp.totalContado;
    });
    return initial;
  });

  const [conteoEfectivo, setConteoEfectivo] = useState<ConteoEfectivo[]>(() =>
    denominaciones.filter((d) => d.activa).map((d) => ({
      denominacionId: d.id,
      valor: d.valor,
      cantidad: 0,
      subtotal: 0,
    }))
  );

  const [cheques, setCheques] = useState<EntryCheque[]>([]);
  const [nuevoChequeNumero, setNuevoChequeNumero] = useState('');
  const [nuevoChequeMonto, setNuevoChequeMonto] = useState('');
  const [isFinalized, setIsFinalized] = useState(cuadre?.estado === 'Cuadrado');
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const totalEfectivo = useMemo(
    () => conteoEfectivo.reduce((sum, c) => sum + c.subtotal, 0),
    [conteoEfectivo]
  );

  const totalCheques = useMemo(
    () => cheques.reduce((sum, c) => sum + c.monto, 0),
    [cheques]
  );

  const computedMontos = useMemo(() => {
    if (!cuadre) return {};
    const result: Record<string, number> = { ...montosPago };
    cuadre.metodosPago.forEach((mp) => {
      if (mp.nombre === 'Efectivo') {
        result[mp.id] = totalEfectivo;
      } else if (mp.nombre === 'Cheques') {
        result[mp.id] = totalCheques;
      }
    });
    return result;
  }, [cuadre, montosPago, totalEfectivo, totalCheques]);

  const totalContadoGeneral = useMemo(() => {
    if (!cuadre) return 0;
    return cuadre.metodosPago.reduce((sum, mp) => sum + (computedMontos[mp.id] || 0), 0);
  }, [cuadre, computedMontos]);

  const diferenciaGeneral = useMemo(() => {
    if (!cuadre) return 0;
    return totalContadoGeneral - cuadre.totalSistema;
  }, [cuadre, totalContadoGeneral]);

  const resultado: ResultadoCuadre = useMemo(() => {
    if (diferenciaGeneral === 0) return 'Satisfactorio';
    if (diferenciaGeneral < 0) return 'Faltante';
    return 'Sobrante';
  }, [diferenciaGeneral]);

  const handleDenominacionChange = useCallback((index: number, cantidad: number) => {
    if (cantidad < 0 || isNaN(cantidad)) return;
    setConteoEfectivo((prev) => {
      const next = [...prev];
      next[index] = {
        ...next[index],
        cantidad,
        subtotal: cantidad * next[index].valor,
      };
      return next;
    });
  }, []);

  const handleMontoChange = useCallback((mpId: string, value: number) => {
    if (value < 0 || isNaN(value)) return;
    setMontosPago((prev) => ({ ...prev, [mpId]: value }));
  }, []);

  const handleAddCheque = useCallback(() => {
    const monto = parseFloat(nuevoChequeMonto);
    if (!nuevoChequeNumero || isNaN(monto) || monto <= 0) return;
    setCheques((prev) => [
      ...prev,
      { id: `chk-${Date.now()}`, numero: nuevoChequeNumero, monto },
    ]);
    setNuevoChequeNumero('');
    setNuevoChequeMonto('');
  }, [nuevoChequeNumero, nuevoChequeMonto]);

  const handleRemoveCheque = useCallback((chequeId: string) => {
    setCheques((prev) => prev.filter((c) => c.id !== chequeId));
  }, []);

  const handleFinalize = useCallback(() => {
    setIsFinalized(true);
    setShowConfirmModal(false);
  }, []);

  if (!cuadre) {
    return (
      <div className="empty-state">
        <p>Cuadre no encontrado.</p>
        <button className="btn btn-secondary" style={{ marginTop: 12 }} onClick={() => navigate('/cuadre-de-caja')}>
          Volver al listado
        </button>
      </div>
    );
  }

  const canEdit = !isFinalized && cuadre.estado !== 'Cuadrado';
  const activeMetodo = cuadre.metodosPago[activeTab];

  return (
    <>
      {/* Cashier Info */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-header">
          <h3>Informacion de la Cajera</h3>
          <span className={`badge badge-${(isFinalized ? 'cuadrado' : cuadre.estado).toLowerCase()}`}>
            {isFinalized ? 'Cuadrado' : cuadre.estado}
          </span>
        </div>
        <div className="card-body">
          <div className="detail-grid">
            <div className="detail-item">
              <label>Cajera</label>
              <span>{cuadre.cajeraNombre} {cuadre.cajeraApellido}</span>
            </div>
            <div className="detail-item">
              <label>Caja</label>
              <span>{cuadre.cajaNumero}</span>
            </div>
            <div className="detail-item">
              <label>Tienda</label>
              <span>{cuadre.tiendaNombre}</span>
            </div>
            <div className="detail-item">
              <label>Fecha</label>
              <span>{formatDate(cuadre.fecha)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Methods Reconciliation */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-header">
          <h3>Conciliacion por Metodo de Pago</h3>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <div className="payment-tabs">
            {cuadre.metodosPago.map((mp, idx) => (
              <button
                key={mp.id}
                className={`payment-tab${idx === activeTab ? ' active' : ''}`}
                onClick={() => setActiveTab(idx)}
              >
                {mp.nombre}
              </button>
            ))}
          </div>

          <div className="payment-tab-content" style={{ padding: '20px' }}>
            {/* System expected */}
            <div className="reconciliation-section">
              <h4>Total Sistema: {formatCurrency(activeMetodo.totalSistema)}</h4>
            </div>

            {/* Input area depends on method type */}
            {activeMetodo.nombre === 'Efectivo' ? (
              <div className="reconciliation-section">
                <h4>Conteo por Denominacion</h4>
                <div className="denomination-grid">
                  {conteoEfectivo.map((entry, idx) => (
                    <React.Fragment key={entry.denominacionId}>
                      <span className="denom-label">
                        ${entry.valor >= 1 ? entry.valor.toFixed(0) : entry.valor.toFixed(2)}
                      </span>
                      <input
                        type="number"
                        className="form-input form-input-sm"
                        min="0"
                        value={entry.cantidad || ''}
                        onChange={(e) => handleDenominacionChange(idx, parseInt(e.target.value) || 0)}
                        disabled={!canEdit}
                        placeholder="0"
                      />
                      <span className="denom-subtotal">
                        {formatCurrency(entry.subtotal)}
                      </span>
                    </React.Fragment>
                  ))}
                </div>
                <div className="totals-summary" style={{ marginTop: 16 }}>
                  <div className="totals-row">
                    <span className="label">Total Efectivo Contado</span>
                    <span className="value">{formatCurrency(totalEfectivo)}</span>
                  </div>
                  <div className="totals-row">
                    <span className="label">Diferencia</span>
                    <span className={`value ${
                      totalEfectivo - activeMetodo.totalSistema === 0
                        ? 'difference-zero'
                        : totalEfectivo - activeMetodo.totalSistema > 0
                          ? 'difference-positive'
                          : 'difference-negative'
                    }`}>
                      {formatCurrency(totalEfectivo - activeMetodo.totalSistema)}
                    </span>
                  </div>
                </div>
              </div>
            ) : activeMetodo.nombre === 'Cheques' ? (
              <div className="reconciliation-section">
                <h4>Registro de Cheques</h4>
                <div className="cheque-entries">
                  {cheques.length === 0 && (
                    <p style={{ color: 'var(--color-text-light)', fontSize: 13 }}>
                      No se han registrado cheques.
                    </p>
                  )}
                  {cheques.map((chk) => (
                    <div key={chk.id} className="cheque-entry">
                      <span className="cheque-entry-number">#{chk.numero}</span>
                      <span className="cheque-entry-amount" style={{ flex: 1 }}>
                        {formatCurrency(chk.monto)}
                      </span>
                      {canEdit && (
                        <button
                          className="btn btn-sm btn-secondary"
                          onClick={() => handleRemoveCheque(chk.id)}
                        >
                          Eliminar
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                {canEdit && (
                  <div className="add-entry-row">
                    <div className="form-group">
                      <label className="form-label">No. Cheque</label>
                      <input
                        type="text"
                        className="form-input"
                        value={nuevoChequeNumero}
                        onChange={(e) => setNuevoChequeNumero(e.target.value)}
                        placeholder="12345"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Monto</label>
                      <input
                        type="number"
                        className="form-input"
                        min="0"
                        step="0.01"
                        value={nuevoChequeMonto}
                        onChange={(e) => setNuevoChequeMonto(e.target.value)}
                        placeholder="0.00"
                      />
                    </div>
                    <button className="btn btn-sm btn-primary" onClick={handleAddCheque}>
                      Agregar
                    </button>
                  </div>
                )}
                <div className="totals-summary" style={{ marginTop: 16 }}>
                  <div className="totals-row">
                    <span className="label">Total Cheques</span>
                    <span className="value">{formatCurrency(totalCheques)}</span>
                  </div>
                  <div className="totals-row">
                    <span className="label">Diferencia</span>
                    <span className={`value ${
                      totalCheques - activeMetodo.totalSistema === 0
                        ? 'difference-zero'
                        : totalCheques - activeMetodo.totalSistema > 0
                          ? 'difference-positive'
                          : 'difference-negative'
                    }`}>
                      {formatCurrency(totalCheques - activeMetodo.totalSistema)}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              /* Single amount methods (ATH, Bravo Pesos, Puntos, TC Verifone, Creditos y Bonos) */
              <div className="reconciliation-section">
                <h4>Monto Contado</h4>
                <div className="form-group" style={{ maxWidth: 250 }}>
                  <label className="form-label">{activeMetodo.nombre}</label>
                  <input
                    type="number"
                    className="form-input"
                    min="0"
                    step="0.01"
                    value={computedMontos[activeMetodo.id] || ''}
                    onChange={(e) => handleMontoChange(activeMetodo.id, parseFloat(e.target.value) || 0)}
                    disabled={!canEdit}
                    placeholder="0.00"
                  />
                </div>
                <div className="totals-summary" style={{ marginTop: 16 }}>
                  <div className="totals-row">
                    <span className="label">Total Contado</span>
                    <span className="value">{formatCurrency(computedMontos[activeMetodo.id] || 0)}</span>
                  </div>
                  <div className="totals-row">
                    <span className="label">Diferencia</span>
                    <span className={`value ${
                      (computedMontos[activeMetodo.id] || 0) - activeMetodo.totalSistema === 0
                        ? 'difference-zero'
                        : (computedMontos[activeMetodo.id] || 0) - activeMetodo.totalSistema > 0
                          ? 'difference-positive'
                          : 'difference-negative'
                    }`}>
                      {formatCurrency((computedMontos[activeMetodo.id] || 0) - activeMetodo.totalSistema)}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* General Totals */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-header">
          <h3>Resumen General</h3>
        </div>
        <div className="card-body">
          {/* Per-method summary table */}
          <table style={{ marginBottom: 16 }}>
            <thead>
              <tr>
                <th>Metodo de Pago</th>
                <th className="numeric">Sistema</th>
                <th className="numeric">Contado</th>
                <th className="numeric">Diferencia</th>
              </tr>
            </thead>
            <tbody>
              {cuadre.metodosPago.map((mp) => {
                const contado = computedMontos[mp.id] || 0;
                const diff = contado - mp.totalSistema;
                return (
                  <tr key={mp.id}>
                    <td>{mp.nombre}</td>
                    <td className="numeric">{formatCurrency(mp.totalSistema)}</td>
                    <td className="numeric">{formatCurrency(contado)}</td>
                    <td className="numeric">
                      <span className={
                        diff === 0 ? 'difference-zero' : diff > 0 ? 'difference-positive' : 'difference-negative'
                      }>
                        {formatCurrency(diff)}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="totals-summary">
            <div className="totals-row">
              <span className="label">Total Sistema</span>
              <span className="value">{formatCurrency(cuadre.totalSistema)}</span>
            </div>
            <div className="totals-row">
              <span className="label">Total Contado</span>
              <span className="value">{formatCurrency(totalContadoGeneral)}</span>
            </div>
            <div className="totals-row total-final">
              <span className="label">Diferencia</span>
              <span className={`value ${
                diferenciaGeneral === 0 ? 'difference-zero' : diferenciaGeneral > 0 ? 'difference-positive' : 'difference-negative'
              }`}>
                {formatCurrency(diferenciaGeneral)}
              </span>
            </div>
          </div>

          {/* Result badge */}
          {(isFinalized || totalContadoGeneral > 0) && (
            <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>Resultado:</span>
              <span className={`badge badge-${resultado.toLowerCase()}`}>
                {resultado}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
        <button className="btn btn-secondary" onClick={() => navigate('/cuadre-de-caja')}>
          Volver
        </button>
        {canEdit && (
          <button
            className="btn btn-success"
            onClick={() => setShowConfirmModal(true)}
          >
            Finalizar Cuadre
          </button>
        )}
      </div>

      {/* Confirm Modal */}
      {showConfirmModal && (
        <div className="modal-overlay" onClick={() => setShowConfirmModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Confirmar Finalizacion</h3>
            </div>
            <div className="modal-body">
              <p style={{ marginBottom: 12 }}>
                Esta a punto de finalizar el cuadre de caja para <strong>{cuadre.cajeraNombre} {cuadre.cajeraApellido}</strong>.
              </p>
              <div className="totals-summary">
                <div className="totals-row">
                  <span className="label">Total Sistema</span>
                  <span className="value">{formatCurrency(cuadre.totalSistema)}</span>
                </div>
                <div className="totals-row">
                  <span className="label">Total Contado</span>
                  <span className="value">{formatCurrency(totalContadoGeneral)}</span>
                </div>
                <div className="totals-row total-final">
                  <span className="label">Diferencia</span>
                  <span className={`value ${
                    diferenciaGeneral === 0 ? 'difference-zero' : diferenciaGeneral > 0 ? 'difference-positive' : 'difference-negative'
                  }`}>
                    {formatCurrency(diferenciaGeneral)}
                  </span>
                </div>
              </div>
              <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 13 }}>Resultado:</span>
                <span className={`badge badge-${resultado.toLowerCase()}`}>{resultado}</span>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowConfirmModal(false)}>
                Cancelar
              </button>
              <button className="btn btn-success" onClick={handleFinalize}>
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// Need React in scope for Fragment usage
import React from 'react';
