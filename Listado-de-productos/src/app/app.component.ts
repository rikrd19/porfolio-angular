import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListadoProductosComponent } from "./listado-productos/listado-productos.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ListadoProductosComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {
  title = 'Tienda-online';
  
}
