export interface Reserva {
  id?: number;
  usuario_id: number;
  libro_id: number;
  estado: string;
  fecha?: Date;
}