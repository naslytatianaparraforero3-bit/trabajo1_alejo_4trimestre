type CampoFormulario = {
    nombre: string,
    tipo: "texto" | "numero" | "email",
    valor: string | number
}

function validarCampos(campos: CampoFormulario[]): string[] {
    const invalidInput: string[] = []
    
    campos.forEach(ca => {
        if (ca.tipo === "email" && !ca.valor.toString().includes("@")) {
            invalidInput.push(ca.nombre)
        } else if (ca.tipo === "numero" && typeof ca.valor !== "number") {
            invalidInput.push(ca.nombre)
        } else if (ca.tipo === "texto" && typeof ca.valor !== "string") {
            invalidInput.push(ca.nombre)
        }
    })

    return invalidInput
}