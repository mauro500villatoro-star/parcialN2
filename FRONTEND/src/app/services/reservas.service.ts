import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ReservasService {

  private api = 'http://localhost:3000/api/reservas';

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<any[]>(this.api);
  }

  crear(data: any) {
    return this.http.post(this.api, data);
  }

  cancelar(id: number) {
    return this.http.put(`${this.api}/cancelar/${id}`, {});
  }

  devolver(id: number) {
    return this.http.put(`${this.api}/devolver/${id}`, {});
  }
}