export class MensajeError extends Error {
  constructor(
    public tipo: string,
    mensaje: string
  ) {
    super(mensaje);
    this.name = "ErrorProceso";
  }
}