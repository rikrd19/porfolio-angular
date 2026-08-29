import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Egreso } from './egreso.model';

@Injectable({
  providedIn: 'root'
})
export class EgresoService {

  private egresosSubject = new BehaviorSubject<Egreso[]>([
    new Egreso('Renta Depto', 900),
    new Egreso('Ropa', 200)
  ]);

  egresos$ = this.egresosSubject.asObservable();

  agregar(descripcion: string, valor: number) {
    const actuales = this.egresosSubject.getValue();
    this.egresosSubject.next([...actuales, new Egreso(descripcion, valor)]);
  }

  eliminar(egreso: Egreso) {
    const actuales = this.egresosSubject.getValue();
    this.egresosSubject.next(actuales.filter(item => item !== egreso));
  }

}