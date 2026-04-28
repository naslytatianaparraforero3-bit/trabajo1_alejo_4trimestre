type Email = {
    tipo: "email",
    descripcion: string,
    asunto: string,
    mensaje: string
}

type Sms = {
    tipo: "sms",
    numeroDestino: number,
    mensaje: string
}

type Push = {
    tipo: "push",
    posicion: string
}

type Notificacion = Email | Sms | Push

function enviarNotificacion(notificacion: Notificacion) {
    if (notificacion.tipo === "email") {
        console.log("Enviando email: " + notificacion.asunto)
    } else if (notificacion.tipo === "sms") {
        console.log("Enviando SMS al: " + notificacion.numeroDestino)
    } else if (notificacion.tipo === "push") {
        console.log("Mostrando push en: " + notificacion.posicion)
    } else {
        console.log("Tipo de notificación no soportado")
    }
}