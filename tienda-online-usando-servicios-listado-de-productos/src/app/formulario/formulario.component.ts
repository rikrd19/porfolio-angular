import { Component } from '@angular/core';
import { Producto } from '../producto/producto.modelo';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../producto.service';

@Component({
  selector: 'app-formulario',
  imports: [FormsModule],
  templateUrl: './formulario.component.html'
})
export class FormularioComponent {

  descripcionInput: string = '';
  precioInput: number | null = null;

  constructor(private productoService: ProductoService) { }

  agregarProducto(evento: Event) {
    evento.preventDefault();

    // validar que sean valores correctos que no sean vacios
    if (this.descripcionInput.trim() === ''
      || this.precioInput == null || this.precioInput <= 0) {
      console.log('Debe Ingresar una descripcion y precios validos.');
      return;
    }

    const producto = new Producto(this.descripcionInput,
      this.precioInput);

    // Agregamos el nuevo producto usando el servicio
    this.productoService.agregarProducto(producto);

    // limpiamos los campos del formulario
    this.descripcionInput = '';
    this.precioInput = null;
  }
}
