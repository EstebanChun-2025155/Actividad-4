import { MensajeError } from "../models/error";

const URLUsuario = "https://jsonplaceholder.typicode.com/users";

export async function solicitarUsuarios(): Promise<Response> {
    const respuesta = await fetch(URLUsuario);

    if (!respuesta.ok) {
        throw new MensajeError(
            "Error de respuesta",
            `La API respondió con el código ${respuesta.status}.`
        );
    }

    return respuesta;
}

