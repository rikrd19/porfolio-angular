import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-monto-resultado',
  imports: [],
  templateUrl: './monto-resultado.component.html',
  styleUrl: './monto-resultado.component.css'
})
export class MontoResultadoComponent {

  @Input() resultadoHijo: number | null = null;

}
