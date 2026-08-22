import { Component } from '@angular/core';
import { ProductoComponent } from '../producto/producto.component';
import { Producto } from '../producto/producto.modelo';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-listado-productos',
  imports: [ProductoComponent, FormsModule],
  templateUrl: './listado-productos.component.html'
})
export class ListadoProductosComponent {

  productos: Producto[] = [
    new Producto('Pantalon', 10),
    new Producto('Busas', 5),
    new Producto('Camisa', 7),
    new Producto('Short', 3)
  ]

  descripcionInput: string = '';
  precioInput: number | null = null;

  agregarProducto() {
    // validar que sean valores correctos que no sean vacios
    if (this.descripcionInput.trim() === '' || this.precioInput == null || this.precioInput <= 0) {
      console.log('Debe Ingresar una descripcion y precios validos.');
      return;
    }

    const producto = new Producto(this.descripcionInput, this.precioInput);
    this.productos.push(producto);

    // limpiamos los campos del formulario
    this.descripcionInput = '';
    this.precioInput = null;
  }


}
