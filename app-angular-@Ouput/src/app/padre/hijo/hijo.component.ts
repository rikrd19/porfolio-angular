import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-hijo',
  imports: [],
  templateUrl: './hijo.component.html'
})
export class HijoComponent {

  @Output() notificarPadre = new EventEmitter<string>();
  enviarMensaje() {
    // Emitir el evento con un mensaje (se emite una cadena String)
    this.notificarPadre.emit('Mensaje desde el componente hijo al componente padre');
  }


}
