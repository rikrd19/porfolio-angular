import { Component, ViewChild } from '@angular/core';
import { HijoComponent } from "./hijo/hijo.component";

@Component({
  selector: 'app-padre',
  imports: [HijoComponent],
  templateUrl: './padre.component.html'
})
export class PadreComponent {

  @ViewChild(HijoComponent) componenteHijo!: HijoComponent;

  cambiarMensajeHijo() {
    if (this.componenteHijo) {
      this.componenteHijo.cambiarMensaje('Mensaje Actualizado desde el componente Padre');
    }
  }
}
