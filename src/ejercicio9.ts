type Unidad = "cm" | "m" | "km"

function convertirUnidades(valor: number, de: Unidad, a: Unidad): number {
    // Primero convertimos todo a metros (base)
    let metros: number = 0

    if (de === "cm") metros = valor / 100
    else if (de === "km") metros = valor * 1000
    else metros = valor

    // Luego convertimos de metros a la unidad destino
    if (a === "cm") return metros * 100
    else if (a === "km") return metros / 1000
    
    return metros
}