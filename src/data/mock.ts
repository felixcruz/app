import type {
  Cajera,
  Turno,
  CuadreCaja,
  Denominacion,
  HistorialEntry,
  MetodoPagoConfig,
  ParametroSistema,
} from '../types';

// === Denominaciones ===
export const denominaciones: Denominacion[] = [
  { id: 'd-1', tipo: 'billete', valor: 100, activa: true },
  { id: 'd-2', tipo: 'billete', valor: 50, activa: true },
  { id: 'd-3', tipo: 'billete', valor: 20, activa: true },
  { id: 'd-4', tipo: 'billete', valor: 10, activa: true },
  { id: 'd-5', tipo: 'billete', valor: 5, activa: true },
  { id: 'd-6', tipo: 'billete', valor: 1, activa: true },
  { id: 'd-7', tipo: 'moneda', valor: 0.25, activa: true },
  { id: 'd-8', tipo: 'moneda', valor: 0.10, activa: true },
  { id: 'd-9', tipo: 'moneda', valor: 0.05, activa: true },
  { id: 'd-10', tipo: 'moneda', valor: 0.01, activa: true },
];

// === Cajeras ===
export const cajeras: Cajera[] = [
  { id: 'caj-1', nombre: 'María', apellido: 'González', codigo: 'MG-001', cajaAsignada: 'Caja 1', tiendaId: 't-1', tiendaNombre: 'Tienda Centro', activa: true },
  { id: 'caj-2', nombre: 'Ana', apellido: 'Rodríguez', codigo: 'AR-002', cajaAsignada: 'Caja 2', tiendaId: 't-1', tiendaNombre: 'Tienda Centro', activa: true },
  { id: 'caj-3', nombre: 'Carmen', apellido: 'López', codigo: 'CL-003', cajaAsignada: 'Caja 3', tiendaId: 't-1', tiendaNombre: 'Tienda Centro', activa: true },
  { id: 'caj-4', nombre: 'Laura', apellido: 'Martínez', codigo: 'LM-004', cajaAsignada: 'Caja 1', tiendaId: 't-2', tiendaNombre: 'Tienda Norte', activa: true },
  { id: 'caj-5', nombre: 'Rosa', apellido: 'Hernández', codigo: 'RH-005', cajaAsignada: 'Caja 2', tiendaId: 't-2', tiendaNombre: 'Tienda Norte', activa: false },
  { id: 'caj-6', nombre: 'Elena', apellido: 'Díaz', codigo: 'ED-006', cajaAsignada: 'Caja 1', tiendaId: 't-3', tiendaNombre: 'Tienda Sur', activa: true },
];

// === Turnos ===
export const turnos: Turno[] = [
  { id: 'tur-1', fecha: '2026-02-09', tiendaId: 't-1', tiendaNombre: 'Tienda Centro', tipo: 'Apertura', horaApertura: '08:00', horaCierre: null, estado: 'Abierto' },
  { id: 'tur-2', fecha: '2026-02-09', tiendaId: 't-2', tiendaNombre: 'Tienda Norte', tipo: 'Apertura', horaApertura: '07:30', horaCierre: '15:30', estado: 'Cerrado' },
  { id: 'tur-3', fecha: '2026-02-08', tiendaId: 't-1', tiendaNombre: 'Tienda Centro', tipo: 'Apertura', horaApertura: '08:00', horaCierre: '16:00', estado: 'Cerrado' },
  { id: 'tur-4', fecha: '2026-02-08', tiendaId: 't-2', tiendaNombre: 'Tienda Norte', tipo: 'Apertura', horaApertura: '07:30', horaCierre: '15:30', estado: 'Cerrado' },
  { id: 'tur-5', fecha: '2026-02-08', tiendaId: 't-3', tiendaNombre: 'Tienda Sur', tipo: 'Apertura', horaApertura: '09:00', horaCierre: '17:00', estado: 'Cerrado' },
  { id: 'tur-6', fecha: '2026-02-07', tiendaId: 't-1', tiendaNombre: 'Tienda Centro', tipo: 'Apertura', horaApertura: '08:00', horaCierre: '16:00', estado: 'Cerrado' },
];

// === Cuadres de Caja ===
export const cuadresDeCaja: CuadreCaja[] = [
  {
    id: 'cc-1',
    cajeraId: 'caj-1', cajeraNombre: 'María', cajeraApellido: 'González',
    cajaNumero: 'Caja 1', turnoId: 'tur-1', tiendaId: 't-1', tiendaNombre: 'Tienda Centro',
    fecha: '2026-02-09', estado: 'Abierto', resultado: null,
    totalSistema: 4580.75, totalContado: 0, diferencia: -4580.75,
    metodosPago: [
      { id: 'mp-1', nombre: 'Efectivo', totalSistema: 2150.50, totalContado: 0, diferencia: -2150.50 },
      { id: 'mp-2', nombre: 'ATH', totalSistema: 980.25, totalContado: 0, diferencia: -980.25 },
      { id: 'mp-3', nombre: 'Tarjeta de Crédito Verifone', totalSistema: 750.00, totalContado: 0, diferencia: -750.00 },
      { id: 'mp-4', nombre: 'Bravo Pesos', totalSistema: 320.00, totalContado: 0, diferencia: -320.00 },
      { id: 'mp-5', nombre: 'Puntos', totalSistema: 180.00, totalContado: 0, diferencia: -180.00 },
      { id: 'mp-6', nombre: 'Cheques', totalSistema: 200.00, totalContado: 0, diferencia: -200.00 },
    ],
  },
  {
    id: 'cc-2',
    cajeraId: 'caj-2', cajeraNombre: 'Ana', cajeraApellido: 'Rodríguez',
    cajaNumero: 'Caja 2', turnoId: 'tur-1', tiendaId: 't-1', tiendaNombre: 'Tienda Centro',
    fecha: '2026-02-09', estado: 'Cerrado', resultado: null,
    totalSistema: 3210.40, totalContado: 0, diferencia: -3210.40,
    metodosPago: [
      { id: 'mp-7', nombre: 'Efectivo', totalSistema: 1800.40, totalContado: 0, diferencia: -1800.40 },
      { id: 'mp-8', nombre: 'ATH', totalSistema: 650.00, totalContado: 0, diferencia: -650.00 },
      { id: 'mp-9', nombre: 'Tarjeta de Crédito Verifone', totalSistema: 510.00, totalContado: 0, diferencia: -510.00 },
      { id: 'mp-10', nombre: 'Bravo Pesos', totalSistema: 150.00, totalContado: 0, diferencia: -150.00 },
      { id: 'mp-11', nombre: 'Puntos', totalSistema: 100.00, totalContado: 0, diferencia: -100.00 },
    ],
  },
  {
    id: 'cc-3',
    cajeraId: 'caj-3', cajeraNombre: 'Carmen', cajeraApellido: 'López',
    cajaNumero: 'Caja 3', turnoId: 'tur-1', tiendaId: 't-1', tiendaNombre: 'Tienda Centro',
    fecha: '2026-02-09', estado: 'Abierto', resultado: null,
    totalSistema: 2890.60, totalContado: 0, diferencia: -2890.60,
    metodosPago: [
      { id: 'mp-12', nombre: 'Efectivo', totalSistema: 1500.60, totalContado: 0, diferencia: -1500.60 },
      { id: 'mp-13', nombre: 'ATH', totalSistema: 890.00, totalContado: 0, diferencia: -890.00 },
      { id: 'mp-14', nombre: 'Tarjeta de Crédito Verifone', totalSistema: 500.00, totalContado: 0, diferencia: -500.00 },
    ],
  },
  {
    id: 'cc-4',
    cajeraId: 'caj-4', cajeraNombre: 'Laura', cajeraApellido: 'Martínez',
    cajaNumero: 'Caja 1', turnoId: 'tur-2', tiendaId: 't-2', tiendaNombre: 'Tienda Norte',
    fecha: '2026-02-09', estado: 'Cerrado', resultado: null,
    totalSistema: 5120.30, totalContado: 0, diferencia: -5120.30,
    metodosPago: [
      { id: 'mp-15', nombre: 'Efectivo', totalSistema: 2800.30, totalContado: 0, diferencia: -2800.30 },
      { id: 'mp-16', nombre: 'ATH', totalSistema: 1200.00, totalContado: 0, diferencia: -1200.00 },
      { id: 'mp-17', nombre: 'Tarjeta de Crédito Verifone', totalSistema: 620.00, totalContado: 0, diferencia: -620.00 },
      { id: 'mp-18', nombre: 'Créditos y Bonos', totalSistema: 500.00, totalContado: 0, diferencia: -500.00 },
    ],
  },
  {
    id: 'cc-5',
    cajeraId: 'caj-1', cajeraNombre: 'María', cajeraApellido: 'González',
    cajaNumero: 'Caja 1', turnoId: 'tur-3', tiendaId: 't-1', tiendaNombre: 'Tienda Centro',
    fecha: '2026-02-08', estado: 'Cuadrado', resultado: 'Satisfactorio',
    totalSistema: 4200.00, totalContado: 4200.00, diferencia: 0,
    metodosPago: [
      { id: 'mp-19', nombre: 'Efectivo', totalSistema: 2000.00, totalContado: 2000.00, diferencia: 0 },
      { id: 'mp-20', nombre: 'ATH', totalSistema: 1200.00, totalContado: 1200.00, diferencia: 0 },
      { id: 'mp-21', nombre: 'Tarjeta de Crédito Verifone', totalSistema: 1000.00, totalContado: 1000.00, diferencia: 0 },
    ],
  },
  {
    id: 'cc-6',
    cajeraId: 'caj-2', cajeraNombre: 'Ana', cajeraApellido: 'Rodríguez',
    cajaNumero: 'Caja 2', turnoId: 'tur-3', tiendaId: 't-1', tiendaNombre: 'Tienda Centro',
    fecha: '2026-02-08', estado: 'Cuadrado', resultado: 'Faltante',
    totalSistema: 3500.00, totalContado: 3485.50, diferencia: -14.50,
    metodosPago: [
      { id: 'mp-22', nombre: 'Efectivo', totalSistema: 1800.00, totalContado: 1785.50, diferencia: -14.50 },
      { id: 'mp-23', nombre: 'ATH', totalSistema: 900.00, totalContado: 900.00, diferencia: 0 },
      { id: 'mp-24', nombre: 'Tarjeta de Crédito Verifone', totalSistema: 800.00, totalContado: 800.00, diferencia: 0 },
    ],
  },
  {
    id: 'cc-7',
    cajeraId: 'caj-4', cajeraNombre: 'Laura', cajeraApellido: 'Martínez',
    cajaNumero: 'Caja 1', turnoId: 'tur-4', tiendaId: 't-2', tiendaNombre: 'Tienda Norte',
    fecha: '2026-02-08', estado: 'Cuadrado', resultado: 'Sobrante',
    totalSistema: 4800.00, totalContado: 4825.00, diferencia: 25.00,
    metodosPago: [
      { id: 'mp-25', nombre: 'Efectivo', totalSistema: 2500.00, totalContado: 2525.00, diferencia: 25.00 },
      { id: 'mp-26', nombre: 'ATH', totalSistema: 1300.00, totalContado: 1300.00, diferencia: 0 },
      { id: 'mp-27', nombre: 'Tarjeta de Crédito Verifone', totalSistema: 1000.00, totalContado: 1000.00, diferencia: 0 },
    ],
  },
];

// === Historial ===
export const historial: HistorialEntry[] = [
  { id: 'h-1', fecha: '2026-02-08', cajeraNombre: 'María', cajeraApellido: 'González', tiendaNombre: 'Tienda Centro', turnoTipo: 'Apertura', resultado: 'Satisfactorio', diferencia: 0, cuadreId: 'cc-5' },
  { id: 'h-2', fecha: '2026-02-08', cajeraNombre: 'Ana', cajeraApellido: 'Rodríguez', tiendaNombre: 'Tienda Centro', turnoTipo: 'Apertura', resultado: 'Faltante', diferencia: -14.50, cuadreId: 'cc-6' },
  { id: 'h-3', fecha: '2026-02-08', cajeraNombre: 'Laura', cajeraApellido: 'Martínez', tiendaNombre: 'Tienda Norte', turnoTipo: 'Apertura', resultado: 'Sobrante', diferencia: 25.00, cuadreId: 'cc-7' },
  { id: 'h-4', fecha: '2026-02-07', cajeraNombre: 'María', cajeraApellido: 'González', tiendaNombre: 'Tienda Centro', turnoTipo: 'Apertura', resultado: 'Satisfactorio', diferencia: 0, cuadreId: 'cc-old-1' },
  { id: 'h-5', fecha: '2026-02-07', cajeraNombre: 'Carmen', cajeraApellido: 'López', tiendaNombre: 'Tienda Centro', turnoTipo: 'Apertura', resultado: 'Faltante', diferencia: -8.25, cuadreId: 'cc-old-2' },
  { id: 'h-6', fecha: '2026-02-07', cajeraNombre: 'Elena', cajeraApellido: 'Díaz', tiendaNombre: 'Tienda Sur', turnoTipo: 'Apertura', resultado: 'Satisfactorio', diferencia: 0, cuadreId: 'cc-old-3' },
  { id: 'h-7', fecha: '2026-02-06', cajeraNombre: 'Ana', cajeraApellido: 'Rodríguez', tiendaNombre: 'Tienda Centro', turnoTipo: 'Apertura', resultado: 'Sobrante', diferencia: 5.00, cuadreId: 'cc-old-4' },
  { id: 'h-8', fecha: '2026-02-06', cajeraNombre: 'Laura', cajeraApellido: 'Martínez', tiendaNombre: 'Tienda Norte', turnoTipo: 'Apertura', resultado: 'Satisfactorio', diferencia: 0, cuadreId: 'cc-old-5' },
];

// === Configuración - Métodos de Pago ===
export const metodosPagoConfig: MetodoPagoConfig[] = [
  { id: 'mpc-1', nombre: 'Efectivo', activo: true, requiereDetalle: true, tipoEntrada: 'denominacion' },
  { id: 'mpc-2', nombre: 'ATH', activo: true, requiereDetalle: false, tipoEntrada: 'monto_unico' },
  { id: 'mpc-3', nombre: 'Tarjeta de Crédito Verifone', activo: true, requiereDetalle: false, tipoEntrada: 'monto_unico' },
  { id: 'mpc-4', nombre: 'Bravo Pesos', activo: true, requiereDetalle: false, tipoEntrada: 'monto_unico' },
  { id: 'mpc-5', nombre: 'Puntos', activo: true, requiereDetalle: false, tipoEntrada: 'monto_unico' },
  { id: 'mpc-6', nombre: 'Cheques', activo: true, requiereDetalle: true, tipoEntrada: 'entradas_multiples' },
  { id: 'mpc-7', nombre: 'Créditos y Bonos', activo: true, requiereDetalle: false, tipoEntrada: 'monto_unico' },
];

// === Configuración - Parámetros del Sistema ===
export const parametrosSistema: ParametroSistema[] = [
  { id: 'ps-1', clave: 'tolerancia_diferencia', valor: '0.50', descripcion: 'Monto máximo de diferencia tolerado antes de marcar como Faltante/Sobrante' },
  { id: 'ps-2', clave: 'moneda', valor: 'USD', descripcion: 'Moneda utilizada en la operación' },
  { id: 'ps-3', clave: 'formato_fecha', valor: 'DD/MM/YYYY', descripcion: 'Formato de fecha para reportes' },
  { id: 'ps-4', clave: 'requiere_supervisor', valor: 'true', descripcion: 'Requiere aprobación de supervisor para cerrar cuadre con diferencia' },
  { id: 'ps-5', clave: 'max_intentos_cuadre', valor: '3', descripcion: 'Número máximo de intentos de cuadre por cajera por turno' },
];

export const tiendas = [
  { id: 't-1', nombre: 'Tienda Centro' },
  { id: 't-2', nombre: 'Tienda Norte' },
  { id: 't-3', nombre: 'Tienda Sur' },
];
