import { Component, Input } from '@angular/core';
import { Producto } from './producto.modelo';
import { ProductoService } from '../producto.service';

@Component({
  selector: 'app-producto',
  imports: [],
  templateUrl: './producto.component.html'
})

export class ProductoComponent {
 @Input() producto!: Producto;

 constructor(private productoService: ProductoService){}

 emitirDetalleProducto(){
  this.productoService.detalleProductorEmitter.emit(this.producto);
 }
}
