import { EventEmitter, Injectable } from '@angular/core';
import { Producto } from './producto/producto.modelo';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  productos: Producto[] = [
    new Producto('Pantalon', 10),
    new Producto('Busas', 5),
    new Producto('Camisa', 7),
    new Producto('Short', 3)
  ];
  // no se usa constructor

  // variable emisor de eventos 
  detalleProductorEmitter = new EventEmitter<Producto>();

   agregarProducto(producto: Producto) {
    this.productos.push(producto);
  }
  
}
