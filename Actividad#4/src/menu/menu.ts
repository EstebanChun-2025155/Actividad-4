import { rl } from "../utils/readline";
import { descargarUsuariosApi } from "../services/usuarioService";

export function mostrarMenu(): void {
    console.log("\n===== MENÚ DE USUARIOS =====");
    console.log("1. Descargar usuarios desde la API");
    console.log("0. Salir");

    rl.question("Seleccione una opción: ", async (opcion) => {
        switch (opcion.trim()) {
            case "1":
                await descargarUsuariosApi();
                mostrarMenu();
                break;

            case "0":
                console.log("Programa finalizado.");
                rl.close();
                break;

            default:
                console.log("Opción no válida.");
                mostrarMenu();
                break;
        }
    });
}