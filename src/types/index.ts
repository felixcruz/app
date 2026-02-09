// === Cashier (Cajera) ===
export interface Cajera {
  id: string;
  nombre: string;
  apellido: string;
  codigo: string;
  cajaAsignada: string;
  tiendaId: string;
  tiendaNombre: string;
  activa: boolean;
}

// === Shift (Turno) ===
export type EstadoTurno = 'Abierto' | 'Cerrado';

export interface Turno {
  id: string;
  fecha: string;
  tiendaId: string;
  tiendaNombre: string;
  tipo: 'Apertura' | 'Cierre';
  horaApertura: string;
  horaCierre: string | null;
  estado: EstadoTurno;
}

// === Cuadre de Caja ===
export type EstadoCuadre = 'Abierto' | 'Cerrado' | 'Cuadrado';
export type ResultadoCuadre = 'Satisfactorio' | 'Faltante' | 'Sobrante';

export interface MetodoPago {
  id: string;
  nombre: string;
  totalSistema: number;
  totalContado: number;
  diferencia: number;
}

export interface CuadreCaja {
  id: string;
  cajeraId: string;
  cajeraNombre: string;
  cajeraApellido: string;
  cajaNumero: string;
  turnoId: string;
  tiendaId: string;
  tiendaNombre: string;
  fecha: string;
  estado: EstadoCuadre;
  resultado: ResultadoCuadre | null;
  totalSistema: number;
  totalContado: number;
  diferencia: number;
  metodosPago: MetodoPago[];
}

// === Denomination (for cash counting) ===
export interface Denominacion {
  id: string;
  tipo: 'billete' | 'moneda';
  valor: number;
  activa: boolean;
}

// === Cash Count Entry ===
export interface ConteoEfectivo {
  denominacionId: string;
  valor: number;
  cantidad: number;
  subtotal: number;
}

// === Check Entry ===
export interface EntryCheque {
  id: string;
  numero: string;
  monto: number;
}

// === Historial ===
export interface HistorialEntry {
  id: string;
  fecha: string;
  cajeraNombre: string;
  cajeraApellido: string;
  tiendaNombre: string;
  turnoTipo: string;
  resultado: ResultadoCuadre;
  diferencia: number;
  cuadreId: string;
}

// === Configuration ===
export interface MetodoPagoConfig {
  id: string;
  nombre: string;
  activo: boolean;
  requiereDetalle: boolean;
  tipoEntrada: 'denominacion' | 'monto_unico' | 'entradas_multiples';
}

export interface ParametroSistema {
  id: string;
  clave: string;
  valor: string;
  descripcion: string;
}
