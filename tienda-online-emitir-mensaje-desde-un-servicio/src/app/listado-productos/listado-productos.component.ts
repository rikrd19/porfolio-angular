import { Component } from '@angular/core';
import { ProductoComponent } from '../producto/producto.component';
import { Producto } from '../producto/producto.modelo';
import { FormsModule } from '@angular/forms';
import { FormularioComponent } from "../formulario/formulario.component";
import { ProductoService } from '../producto.service';


@Component({
  selector: 'app-listado-productos',
  imports: [ProductoComponent, FormsModule, FormularioComponent],
  templateUrl: './listado-productos.component.html'
})
export class ListadoProductosComponent {

  productos: Producto[] = [];
  // se inyecta el servicio con el constructor
  constructor(private productoService: ProductoService) {
    this.productoService.detalleProductorEmitter.subscribe(
      (producto: Producto) => alert(`Producto: ${producto.descripcion}, $${producto.precio}`)
    );
   }

  ngOnInit() {
    // Inicializar los productos
    this.productos = this.productoService.productos;
  }

}
