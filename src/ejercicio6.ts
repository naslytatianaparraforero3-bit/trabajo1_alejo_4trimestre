type Calificacion = {
    estudianteId: number,
    materia: string,
    categoria: "tareas" | "quices" | "examen",
    nota: number
}

function promedioPorCategoria(calificaciones: Calificacion[], id: number, cat: "tareas" | "quices" | "examen") {
    const filtradas = calificaciones.filter(c => c.estudianteId === id && c.categoria === cat)
    
    if (filtradas.length === 0) return 0

    const suma = filtradas.reduce((acc, cur) => acc + cur.nota, 0)
    return suma / filtradas.length
}