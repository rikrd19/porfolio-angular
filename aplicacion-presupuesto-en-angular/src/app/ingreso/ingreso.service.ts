import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Ingreso } from './ingreso.model';

@Injectable({
  providedIn: 'root'
})
export class IngresoService {

  private ingresosSubject = new BehaviorSubject<Ingreso[]>([
    new Ingreso('Salario', 4000),
    new Ingreso('Venta Coche', 500)
  ]);

  ingresos$ = this.ingresosSubject.asObservable();

  agregar(descripcion: string, valor: number) {
    const actuales = this.ingresosSubject.getValue();
    this.ingresosSubject.next([...actuales, new Ingreso(descripcion, valor)]);
  }

  eliminar(ingreso: Ingreso) {
    const actuales = this.ingresosSubject.getValue();
    this.ingresosSubject.next(actuales.filter(item => item !== ingreso));
  }

}