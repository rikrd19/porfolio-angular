import { Component } from '@angular/core';
import { CabeceroComponent } from "./cabecero/cabecero.component";
import { FormularioComponent } from "./formulario/formulario.component";
import { IngresoComponent } from "./ingreso/ingreso.component";
import { EgresoComponent } from "./egreso/egreso.component";
import { Ingreso } from './ingreso/ingreso.model';
import { Egreso } from './egreso/egreso.model';
import { IngresoService } from './ingreso/ingreso.service';
import { EgresoService } from './egreso/egreso.service';

@Component({
  selector: 'app-root',
  imports: [CabeceroComponent, FormularioComponent, IngresoComponent, EgresoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  ingresos: Ingreso[] = [];
  egresos: Egreso[] = [];

  constructor(
    private ingresoServicio: IngresoService,
    private egresoServicio: EgresoService
  ){
    this.ingresoServicio.ingresos$.subscribe(ingresos => this.ingresos = ingresos);
    this.egresoServicio.egresos$.subscribe(egresos => this.egresos = egresos);
  }

  getIngresoTotal(){
    return this.ingresos.reduce((total, ingreso) => total + ingreso.valor, 0);
  }

  getEgresoTotal(){
    return this.egresos.reduce((total, egreso) => total + egreso.valor, 0);
  }

  getPorcentajeTotal(){
    const ingresoTotal = this.getIngresoTotal();
    return ingresoTotal === 0 ? 0 : this.getEgresoTotal() / ingresoTotal;
  }

  getPresupuestoTotal(){
    return this.getIngresoTotal() - this.getEgresoTotal();
  }
}