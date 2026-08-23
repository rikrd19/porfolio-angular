import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-hijo',
  imports: [],
  templateUrl: './hijo.component.html'
})
export class HijoComponent {
// !: operador non-null assertion
// confie en que esta propiedad va a ser inicializada
@Input() mensaje!: string;

}
