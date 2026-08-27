import { Component, LOCALE_ID } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { MostrarMensajeComponent } from "./mostrar-mensaje/mostrar-mensaje.component";
import { ReplicadorComponent } from "./replicador/replicador.component";
import { SaludarComponent } from "./saludar/saludar.component";
import { ComponenteIfComponent } from "./componente-if/componente-if.component";
import { AgregarTareaComponent } from "./agregar-tarea/agregar-tarea.component";
import { ComponenteForComponent } from "./componente-for/componente-for.component";
import { PadreComponent } from "./padre/padre.component";
import { MensajeService } from './mensaje.service';
import { ListadoUsuariosComponent } from "./listado-usuarios/listado-usuarios.component";
import { EjemploPipesComponent } from "./ejemplo-pipes/ejemplo-pipes.component";
import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';

// Registramos los datos de localizacion para espanol
registerLocaleData(localeEs, 'es');

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ComponenteIfComponent, AgregarTareaComponent, ComponenteForComponent, PadreComponent, ListadoUsuariosComponent, EjemploPipesComponent],
 providers:[{provide: LOCALE_ID, useValue: 'es'}],
  templateUrl: './app.component.html'

})
export class AppComponent {
  title = 'Ejemplo Pipes en Angular';

  mensaje: string;

  constructor(mensajeService: MensajeService) {
    this.mensaje = mensajeService.obtenerMensaje();
  }
}
