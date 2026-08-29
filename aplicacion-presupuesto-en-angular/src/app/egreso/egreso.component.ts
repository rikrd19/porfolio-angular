import { Component, OnDestroy } from '@angular/core';
import { Egreso } from './egreso.model';
import { EgresoService } from './egreso.service';
import { IngresoService } from '../ingreso/ingreso.service';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-egreso',
  imports: [CommonModule],
  templateUrl: './egreso.component.html',
  styleUrl: './egreso.component.css'
})
export class EgresoComponent implements OnDestroy {

  egresos: Egreso[] = [];
  ingresoTotal = 0;
  private suscripciones: Subscription[] = [];

  constructor(
    private egresoServicio: EgresoService,
    private ingresoServicio: IngresoService
  ) {
    this.suscripciones.push(
      this.egresoServicio.egresos$.subscribe(egresos => this.egresos = egresos),
      this.ingresoServicio.ingresos$.subscribe(ingresos =>
        this.ingresoTotal = ingresos.reduce((total, ingreso) => total + ingreso.valor, 0)
      )
    );
  }

  eliminarEgreso(egreso: Egreso) {
    this.egresoServicio.eliminar(egreso);
  }

  calcularPorcentaje(egreso: Egreso) {
    return this.ingresoTotal === 0 ? 0 : egreso.valor / this.ingresoTotal;
  }

  ngOnDestroy() {
    this.suscripciones.forEach(suscripcion => suscripcion.unsubscribe());
  }

}