type CambiosUsuarios = {
    tipoCambio: "nombre" | "correo" | "contrasena"
}

function sumarCambios(cambios: CambiosUsuarios[]) {
    const total = {
        nombre: 0,
        correo: 0,
        contrasena: 0
    }

    cambios.forEach(c => {
        if (c.tipoCambio === "nombre") {
            total.nombre++
        } else if (c.tipoCambio === "correo") {
            total.correo++
        } else {
            total.contrasena++
        }
    })

    return total
}