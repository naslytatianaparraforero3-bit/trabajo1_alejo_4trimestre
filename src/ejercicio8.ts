type Usuario = {
    nombre: string,
    edad: number,
    activo: boolean,
    rol: "admin" | "editor" | "visitante"
}

function filtrarUsuarios(usuarios: Usuario[]) {
    return usuarios.filter((u) => 
        u.edad >= 18 && u.activo === true && u.rol !== "visitante"
    )
}