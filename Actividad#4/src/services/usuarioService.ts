import { solicitarUsuarios } from "../api/usuarioApi";
import { MensajeError } from "../models/error";
import { ArchivoUsuariosApi, UsuarioApi } from "../models/usuario";
import { UsuarioApiRepository } from "../persistence/usuarioRepository";

const repository = new UsuarioApiRepository();

export async function descargarUsuariosApi(): Promise<void> {
    const inicio = Date.now();

    console.log("\nConsultando usuarios...");

    try {
        const inicio = Date.now();

        const respuesta = await solicitarUsuarios();

        const final = Date.now();

        console.log(
            `La API respondió en ${final - inicio} ms.`
        );

        const datos = await respuesta.json();

        const usuarios = procesarUsuarios(datos);

        const archivo: ArchivoUsuariosApi = {
            fuente: "JSONPlaceholder",
            fechaConsulta: new Date().toISOString(),
            totalUsuarios: usuarios.length,
            usuarios: usuarios
        };

        const inicioGuardado = Date.now();

        await repository.guardarUsuarios(archivo);

        const finGuardado = Date.now();

        console.log(
            `El archivo se guardó en ${finGuardado - inicioGuardado} ms.`
        );

        console.log(
            `${usuarios.length} usuarios guardados correctamente.`
        );
    } catch (error) {
        mostrarError(error);
    }

    const final = Date.now();

    console.log(
        `Tiempo total: ${final - inicio} ms.`
    );
}

function procesarUsuarios(datos: any): UsuarioApi[] {
    if (!Array.isArray(datos)) {
        throw new MensajeError(
            "Datos inválidos",
            "La API no devolvió una lista de usuarios."
        );
    }

    return datos.map((dato: any) => {
        if (
            typeof dato.id !== "number" ||
            typeof dato.name !== "string" ||
            typeof dato.email !== "string" ||
            typeof dato.username !== "string" ||
            typeof dato.phone !== "string"
        ) {
            throw new MensajeError(
                "Datos incorrectos",
                "Uno de los usuarios no contiene los campos esperados."
            );
        }

        return {
            id: dato.id,
            nombre: dato.name,
            correo: rangoCorreo(dato.email),
            usuario: dato.username,
            telefono: formatoTelefono(dato.phone)
        };
    });
}

function rangoCorreo(correo: string): string {
    const nombreCorreo = correo.split("@")[0];

    return `${nombreCorreo}@gmail.com`;
}

function formatoTelefono(telefono: string): string {
    const numeros = telefono.replace(/\D/g, "").slice(0, 8);

    return `${numeros.slice(0, 4)}-${numeros.slice(4, 8)}`;
}

function mostrarError(error: unknown): void {
    console.log("\nOcurrió un error:");

    if (error instanceof MensajeError) {
        console.log(`Tipo: ${error.tipo}`);
        console.log(`Mensaje: ${error.message}`);
        return;
    }

    if (error instanceof SyntaxError) {
        console.log("JSON inválido");
        console.log("Mensaje: La respuesta de la API no es un JSON válido.");
        return;
    }

    if (error instanceof TypeError) {
        console.log("Error de conexión");
        console.log("Mensaje: No se pudo conectar con la API.");
        return;
    }

    console.log("Error desconocido");
    console.log("Mensaje: Ocurrió un error inesperado.");
}