import { Component } from '@angular/core';
import { HijoComponent } from "./hijo/hijo.component";

@Component({
  selector: 'app-padre',
  imports: [HijoComponent],
  templateUrl: './padre.component.html'
})
export class PadreComponent {
 mensajePadre: string= 'Mensaje de desde el componente padre';
}
