import { Component } from '@angular/core';
import { HijoComponent } from "./hijo/hijo.component";

@Component({
  selector: 'app-padre',
  imports: [HijoComponent],
  templateUrl: './padre.component.html'
})
export class PadreComponent {

  mensaje: string = '';

// Se emitio una cadena (string), es lo que vamos a recibir del componente hijo
recibirNotificacion(mensajeHijo: string) {
this.mensaje = mensajeHijo;
}

}