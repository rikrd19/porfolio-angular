import { Component, Input } from '@angular/core';
import { Producto } from './producto.modelo';

@Component({
  selector: 'app-producto',
  imports: [],
  templateUrl: './producto.component.html'
})

export class ProductoComponent {
 @Input() producto!: Producto;
}
