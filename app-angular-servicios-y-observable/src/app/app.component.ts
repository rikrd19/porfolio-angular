import { Component } from '@angular/core';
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

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ComponenteIfComponent, AgregarTareaComponent, ComponenteForComponent, PadreComponent, ListadoUsuariosComponent],
  templateUrl: './app.component.html'

})
export class AppComponent {
  title = 'Servicios y Observables en Angular';

  mensaje: string;

  constructor(mensajeService: MensajeService){
    this.mensaje = mensajeService.obtenerMensaje();
  }
}
