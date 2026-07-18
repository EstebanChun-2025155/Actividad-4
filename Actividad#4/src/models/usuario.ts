export interface UsuarioApi {
  id: number;
  nombre: string;
  usuario: string;
  correo: string;
  telefono: string;
}

export interface ArchivoUsuariosApi {
  fuente: string;
  fechaConsulta: string;
  totalUsuarios: number;
  usuarios: UsuarioApi[];
}

