import { Component, OnInit } from '@angular/core';
import { LibrosService } from '../../services/libros.service';
import { ReservasService } from '../../services/reservas.service';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  standalone: true,
  selector: 'app-catalogo',
  imports: [CommonModule, MatCardModule, MatButtonModule],
  templateUrl: './catalogo.component.html',
  styleUrls: ['./catalogo.component.css']
})
export class CatalogoComponent implements OnInit {

  disponibles: any[] = [];
  noDisponibles: any[] = [];

  constructor(
    private librosService: LibrosService,
    private reservasService: ReservasService
  ) {}

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.librosService.getDisponibles()
      .subscribe(data => this.disponibles = data);

    this.librosService.getNoDisponibles()
      .subscribe(data => this.noDisponibles = data);
  }

  reservar(libro_id: number) {
    this.reservasService.crear({
      usuario_id: 1,
      libro_id
    }).subscribe(() => {
      alert('Reservado correctamente');
      this.cargar();
    });
  }
}