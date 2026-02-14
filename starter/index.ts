// ============================================
// APP DE PLANIFICACIÓN DE VIAJES
// ============================================

console.log(' App de Planificación de Viajes');

// ============================================
// 1. TIPOS DEL VIAJE
// ============================================

// QUÉ: Estados en los que puede estar un viaje
// PARA: Saber si el viaje está planeado, en curso o ya terminó
// IMPACTO: Evita errores usando solo valores permitidos
type EstadoViaje = 'planeado' | 'en-curso' | 'finalizado';

// QUÉ: Tipos de transporte que se pueden usar
// PARA: Definir cómo se va a viajar
// IMPACTO: Evita usar textos incorrectos
type Transporte = 'avion' | 'bus' | 'carro';

// ============================================
// 2. INTERFAZ PRINCIPAL
// ============================================

// QUÉ: Representa un viaje
// PARA: Guardar la información principal del viaje
// IMPACTO: Organiza los datos del viaje
interface Viaje {
  id: number;
  destino: string;
  transporte: Transporte;
  dias: number;
  estado: EstadoViaje;
}

// ============================================
// 3. FUNCIONES
// ============================================

// QUÉ: Crear un viaje nuevo
// PARA: Registrar un viaje en la app
// IMPACTO: Todos los viajes empiezan planeados
function crearViaje(
  id: number,
  destino: string,
  transporte: Transporte,
  dias: number
): Viaje {
  return {
    id,
    destino,
    transporte,
    dias,
    estado: 'planeado',
  };
}

// QUÉ: Cambiar el estado del viaje
// PARA: Actualizar el progreso del viaje
// IMPACTO: Controla cambios de estado correctamente
function cambiarEstadoViaje(
  viaje: Viaje,
  nuevoEstado: EstadoViaje
): Viaje {
  return {
    ...viaje,
    estado: nuevoEstado,
  };
}

// QUÉ: Revisar si un viaje es largo
// PARA: Saber si dura más de 7 días
// IMPACTO: Ayuda a tomar decisiones
function esViajeLargo(viaje: Viaje): boolean {
  return viaje.dias > 7;
}

// ============================================
// 4. PRUEBA DEL PROGRAMA
// ============================================

const viaje1 = crearViaje(1, 'Cartagena', 'avion', 10);
const viajeEnCurso = cambiarEstadoViaje(viaje1, 'en-curso');

console.log('Viaje:', viajeEnCurso);
console.log('¿Es un viaje largo?', esViajeLargo(viajeEnCurso));