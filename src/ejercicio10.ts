type Pago = 
    | { metodo: "tarjeta", numero: number, cvv: number }
    | { metodo: "transferencia", banco: string, cuenta: string }
    | { metodo: "efectivo" }

function validarPago(pago: Pago): boolean {
    if (pago.metodo === "tarjeta") {
        return !!(pago.numero && pago.cvv);
    } else if (pago.metodo === "transferencia") {
        return !!(pago.banco && pago.cuenta);
    } else if (pago.metodo === "efectivo") {
        return true;
    }
    return false;
}