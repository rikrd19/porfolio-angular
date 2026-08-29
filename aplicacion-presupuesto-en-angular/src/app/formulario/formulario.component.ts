import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IngresoService } from '../ingreso/ingreso.service';
import { EgresoService } from '../egreso/egreso.service';

@Component({
  selector: 'app-formulario',
  imports: [CommonModule, FormsModule],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.css'
})
export class FormularioComponent {
  tipo: string = "ingresoOperacion";
  descripcionInput: string | null = null;
  valorInput: number | null = null;
  error = false;

  constructor(private ingresoServicio: IngresoService, private egresoServicio: EgresoService) { }

  tipoOperacion(evento: Event) {
    const elementoSelect = evento.target as HTMLSelectElement;
    this.tipo = elementoSelect.value;
  }

  agregarValor() {
    if (this.descripcionInput != null && this.valorInput != null) {
      if (this.tipo === 'ingresoOperacion') {
        this.ingresoServicio.agregar(this.descripcionInput, this.valorInput);
      } else {
        this.egresoServicio.agregar(this.descripcionInput, this.valorInput);
      }
      this.error = false;
    } else {
      this.error = true;
    }
    this.descripcionInput = null;
    this.valorInput = null;
  }

}