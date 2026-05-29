interface Estudiante {
    nombre: string;
    edad: number;
    activo: boolean;
}

const estudiantes: Estudiante[] = [
    {
        nombre: "Yerson",
        edad: 18,
        activo: true
    },
    {
        nombre: "Mateo",
        edad: 19,
        activo: false
    }
];

function mostrarEstudiantes(lista: Estudiante[]): void {
    lista.forEach(estudiante => {
        console.log(
            `Nombre: ${estudiante.nombre} | Edad: ${estudiante.edad} | Activo: ${estudiante.activo}`
        );
    });
}

mostrarEstudiantes(estudiantes);
