// ===== EJEMPLO PRÁCTICO DE TYPESCRIPT =====
// Demuestra el uso de interfaces, funciones y arreglos

// 1. DEFINIR UNA INTERFAZ
interface Estudiante {
  nombre: string;
  edad: number;
  calificaciones: number[];
  activo: boolean;
}

// 2. CREAR UN ARREGLO DE ESTUDIANTES
const estudiantes: Estudiante[] = [
  {
    nombre: "Juan García",
    edad: 20,
    calificaciones: [85, 90, 88],
    activo: true
  },
  {
    nombre: "María López",
    edad: 21,
    calificaciones: [92, 95, 90],
    activo: true
  },
  {
    nombre: "Carlos Rodríguez",
    edad: 22,
    calificaciones: [78, 82, 80],
    activo: false
  },
  {
    nombre: "Ana Martínez",
    edad: 20,
    calificaciones: [88, 91, 89],
    activo: true
  }
];

// 3. FUNCIONES CON TIPOS DEFINIDOS
function calcularPromedio(calificaciones: number[]): number {
  const suma = calificaciones.reduce((a, b) => a + b, 0);
  return suma / calificaciones.length;
}

function obtenerEstudiantesPorPromedio(estudiantes: Estudiante[], minimoPromedio: number): Estudiante[] {
  return estudiantes.filter(estudiante => {
    const promedio = calcularPromedio(estudiante.calificaciones);
    return promedio >= minimoPromedio;
  });
}

function listarEstudiantes(lista: Estudiante[]): void {
  console.log("\n========== LISTADO DE ESTUDIANTES ==========\n");
  
  lista.forEach((estudiante, index) => {
    const promedio = calcularPromedio(estudiante.calificaciones).toFixed(2);
    const estado = estudiante.activo ? "Activo" : "Inactivo";
    
    console.log(`${index + 1}. ${estudiante.nombre}`);
    console.log(`   Edad: ${estudiante.edad}`);
    console.log(`   Calificaciones: ${estudiante.calificaciones.join(", ")}`);
    console.log(`   Promedio: ${promedio}`);
    console.log(`   Estado: ${estado}`);
    console.log("");
  });
}

function obtenerMejorEstudiante(estudiantes: Estudiante[]): Estudiante | undefined {
  let mejorEstudiante: Estudiante | undefined;
  let mejorPromedio: number = 0;
  
  estudiantes.forEach(estudiante => {
    const promedio = calcularPromedio(estudiante.calificaciones);
    if (promedio > mejorPromedio) {
      mejorPromedio = promedio;
      mejorEstudiante = estudiante;
    }
  });
  
  return mejorEstudiante;
}

// 4. EJECUTAR EL PROGRAMA
function main(): void {
  console.log("=====================================");
  console.log("SISTEMA DE GESTIÓN DE ESTUDIANTES");
  console.log("=====================================");
  
  // Mostrar todos los estudiantes
  listarEstudiantes(estudiantes);
  
  // Filtrar estudiantes con promedio mayor a 85
  const estudiantesAltos = obtenerEstudiantesPorPromedio(estudiantes, 85);
  console.log("========== ESTUDIANTES CON PROMEDIO >= 85 ==========\n");
  listarEstudiantes(estudiantesAltos);
  
  // Encontrar el mejor estudiante
  const mejor = obtenerMejorEstudiante(estudiantes);
  if (mejor) {
    const promedio = calcularPromedio(mejor.calificaciones).toFixed(2);
    console.log("========== MEJOR ESTUDIANTE ==========");
    console.log(`Nombre: ${mejor.nombre}`);
    console.log(`Promedio: ${promedio}`);
    console.log("======================================\n");
  }
  
  // Estadísticas generales
  const promedioGeneral = estudiantes.reduce((suma, est) => {
    return suma + calcularPromedio(est.calificaciones);
  }, 0) / estudiantes.length;
  
  const activos = estudiantes.filter(e => e.activo).length;
  
  console.log("========== ESTADÍSTICAS GENERALES ==========");
  console.log(`Total de estudiantes: ${estudiantes.length}`);
  console.log(`Estudiantes activos: ${activos}`);
  console.log(`Promedio general: ${promedioGeneral.toFixed(2)}`);
  console.log("===========================================\n");
}

// Ejecutar
main();
