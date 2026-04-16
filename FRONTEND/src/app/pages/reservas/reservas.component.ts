import { Component, OnInit } from '@angular/core';
import { ReservasService } from '../../services/reservas.service';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  standalone: true,
  selector: 'app-reservas',
  imports: [CommonModule, MatCardModule, MatButtonModule],
  templateUrl: './reservas.component.html',
  styleUrls: ['./reservas.component.css']
})
export class ReservasComponent implements OnInit {

  reservas: any[] = [];

  constructor(private service: ReservasService) {}

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.service.getAll().subscribe(data => this.reservas = data);
  }

  cancelar(id: number) {
    this.service.cancelar(id).subscribe(() => this.cargar());
  }

  devolver(id: number) {
    this.service.devolver(id).subscribe(() => this.cargar());
  }
}