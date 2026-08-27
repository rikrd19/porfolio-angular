import { Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import { Producto } from '../producto/producto.modelo';

@Component({
  selector: 'app-formulario',
  imports: [],
  templateUrl: './formulario.component.html'
})
export class FormularioComponent {

  @ViewChild('descripcionInput') descripcionInput!: ElementRef;
  @ViewChild('precioInput') precioInput!: ElementRef;
  @Output() nuevoProducto = new EventEmitter<Producto>();

  agregarProducto(evento: Event) {
    evento.preventDefault();

    // validar que sean valores correctos que no sean vacios
    if (this.descripcionInput.nativeElement.value.trim() === ''
      || this.precioInput == null || this.precioInput.nativeElement.value <= 0) {
      console.log('Debe Ingresar una descripcion y precios validos.');
      return;
    }

    const producto = new Producto(this.descripcionInput.nativeElement.value,
      this.precioInput.nativeElement.value);

    // Emitir el evento de nuevo producto 
    this.nuevoProducto.emit(producto);

    // limpiamos los campos del formulario
    this.descripcionInput.nativeElement.value = '';
    this.precioInput.nativeElement.value = null;
  }
}
