import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-view-child',
  imports: [],
  templateUrl: './view-child.component.html'
})
export class ViewChildComponent {

  @ViewChild('referenciaInput') inputElemento!: ElementRef;

  CambiarTexto() {
    if (this.inputElemento) {
      this.inputElemento.nativeElement.value = 'Texto Cambiado';
    } else {
      console.log('El input no existe')
    }

  }

}
