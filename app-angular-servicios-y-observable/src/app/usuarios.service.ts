import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {
  private apiUrl = 'http://jsonplaceholder.typicode.com/users';

  // Injection de dependencia definido en el constructor ser recibira dependencia de manera auatomatica
  constructor(private http: HttpClient) { }

  obtenerDatos(): Observable<any>{
    return this.http.get(this.apiUrl);   // hace una peticion de tipo get a la Url
  }

  
}
