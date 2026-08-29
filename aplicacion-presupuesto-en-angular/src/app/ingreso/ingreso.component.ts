import { Component, OnDestroy } from '@angular/core';
import { IngresoService } from './ingreso.service';
import { Ingreso } from './ingreso.model';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-ingreso',
  imports: [CommonModule],
  templateUrl: './ingreso.component.html',
  styleUrl: './ingreso.component.css'
})
export class IngresoComponent implements OnDestroy {

  ingresos: Ingreso[] = [];
  private suscripcion?: Subscription;

  constructor(private ingresoServicio: IngresoService){
    this.suscripcion = this.ingresoServicio.ingresos$.subscribe(ingresos => this.ingresos = ingresos);
  }

  eliminarIngreso(ingreso: Ingreso){
    this.ingresoServicio.eliminar(ingreso);
  }

  ngOnDestroy() {
    this.suscripcion?.unsubscribe();
  }

}