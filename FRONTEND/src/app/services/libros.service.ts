import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class LibrosService {

  private api = 'http://localhost:3000/api/libros';

  constructor(private http: HttpClient) {}

  getDisponibles() {
    return this.http.get<any[]>(`${this.api}/disponibles`);
  }

  getNoDisponibles() {
    return this.http.get<any[]>(`${this.api}/no-disponibles`);
    }

  create(data: any) {
    return this.http.post(this.api, data);
  }
}