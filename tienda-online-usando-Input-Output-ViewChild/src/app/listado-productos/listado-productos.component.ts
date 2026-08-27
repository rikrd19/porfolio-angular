import { Component } from '@angular/core';
import { ProductoComponent } from '../producto/producto.component';
import { Producto } from '../producto/producto.modelo';
import { FormsModule } from '@angular/forms';
import { FormularioComponent } from "../formulario/formulario.component";


@Component({
  selector: 'app-listado-productos',
  imports: [ProductoComponent, FormsModule, FormularioComponent],
  templateUrl: './listado-productos.component.html'
})
export class ListadoProductosComponent {

  productos: Producto[] = [
    new Producto('Pantalon', 10),
    new Producto('Busas', 5),
    new Producto('Camisa', 7),
    new Producto('Short', 3)
  ]

  agregarProducto(producto: Producto) {
    this.productos.push(producto);
  }
}
