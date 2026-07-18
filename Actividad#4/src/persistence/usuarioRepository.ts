import { writeFile } from "fs/promises";
import { ArchivoUsuariosApi } from "../models/usuario";
import { MensajeError } from "../models/error";

export class UsuarioApiRepository {

    async guardarUsuarios(datos: ArchivoUsuariosApi): Promise<void> {
        try {
            await writeFile(
                "./src/data/usuariosApi.json",
                JSON.stringify(datos, null, 2),
                "utf-8"
            );
        } catch {
            throw new MensajeError(
                "Error de archivo",
                "No se pudo guardar el archivo usuariosApi.json."
            );
        }
    }
}
