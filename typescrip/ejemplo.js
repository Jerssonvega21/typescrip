var estudiantes = [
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

function mostrarEstudiantes(lista) {
    lista.forEach(function(estudiante) {
        console.log(
            "Nombre: " + estudiante.nombre +
            " | Edad: " + estudiante.edad +
            " | Activo: " + estudiante.activo
        );
    });
}

mostrarEstudiantes(estudiantes);
