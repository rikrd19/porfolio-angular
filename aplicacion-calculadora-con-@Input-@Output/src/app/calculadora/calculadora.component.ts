import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FormularioComponent } from '../formulario/formulario.component';
import { ResultadoComponent } from "./resultado/resultado.component";
import { MontoResultadoComponent } from "./monto-resultado/monto-resultado.component";

@Component({
  selector: 'app-calculadora',
  imports: [FormsModule, FormularioComponent, ResultadoComponent, MontoResultadoComponent],
  templateUrl: './calculadora.component.html',
  styleUrl: './calculadora.component.css'
})
export class CalculadoraComponent {

  resultadoPadre: number = 0;

  procesarResultado(resultadoHijo: number) {
    this.resultadoPadre = resultadoHijo;
  }

 
}
