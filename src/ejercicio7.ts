type Producto = {
    id: number,
    nombre: string,
    cantidad: number,
    categoria: "alimentos" | "tecnología" | "papelería"
}

function evaluarBajoStock(p: Producto): boolean {
    if (p.categoria === "alimentos" && p.cantidad < 20) {
        return true
    } else if (p.categoria === "tecnología" && p.cantidad < 5) {
        return true
    } else if (p.categoria === "papelería" && p.cantidad < 50) {
        return true
    }
    
    return false
}