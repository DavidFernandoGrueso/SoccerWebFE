import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-productos',
  standalone: true,
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css'],
  imports: [CommonModule, CurrencyPipe]  // 👈 IMPORTANTE
})
export class ProductosComponent {
  productos = [
    { nombre: 'Balón', precio: 120000 },
    { nombre: 'Camiseta', precio: 85000 },
    { nombre: 'Guayos', precio: 250000 }
  ];
}

