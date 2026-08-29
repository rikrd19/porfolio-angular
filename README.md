# Porfolio Angular

Repositorio que documenta mi proceso de aprendizaje de **Angular 19**. Contiene una serie de aplicaciones y ejercicios prácticos que crecen en complejidad desde los fundamentos del framework hasta la comunicacion entre componentes, la inyeccion de dependencias, el estado reactivo y la persistencia.

Cada carpeta es una aplicacion Angular independiente y autocontenida, que representa un paso del aprendizaje. A continuacion se describe paso a paso la ruta recorrida.

## Indice de proyectos

| # | Proyecto | Etapa | Tema principal |
|---|---|---|---|
| 1 | [`01-IntroduccionAngular-PDFs`](./01-IntroduccionAngular-PDFs) | Fundamentos | Material del curso (instalacion, CLI, hola mundo) |
| 2 | [`02-Bases-Angular`](./02-Bases-Angular) | Fundamentos | Estructura del CLI, rutas, señales |
| 3 | [`Tarea-Angular-01`](./Tarea-Angular-01) | Fundamentos | Pagina Hero con `signal`, `computed` y pipes |
| 4 | [`Ejercicio-2-Output`](./Ejercicio-2-Output) | Fundamentos | App Dragon Ball Super: `input`/`output`, servicio, `localStorage` |
| 5 | [`app-angular`](./app-angular) | Comunicacion | Decorador `@Input`, two-way binding, `@if`/`@for` |
| 6 | [`app-angular-@Ouput`](./app-angular-@Ouput) | Comunicacion | Decorador `@Output` con `EventEmitter` |
| 7 | [`app-angular-@Viewchild`](./app-angular-@Viewchild) | Comunicacion | Acceso al DOM con `@ViewChild` y `ElementRef` |
| 8 | [`app-angular-@Viewchild-componente-Padre-Hijo`](./app-angular-@Viewchild-componente-Padre-Hijo) | Comunicacion | Acceso del padre al hijo con `@ViewChild` |
| 9 | [`app-angular-pipes`](./app-angular-pipes) | Pipes y servicios | Pipes, localizacion, `HttpClient` |
| 10 | [`app-angular-servicios`](./app-angular-servicios) | Pipes y servicios | Servicios singleton e inyeccion de dependencias |
| 11 | [`app-angular-servicios-y-observable`](./app-angular-servicios-y-observable) | Pipes y servicios | Observables con `HttpClient` y `subscribe` |
| 12 | [`aplicacion-calculadora`](./aplicacion-calculadora) | Aplicaciones | Calculadora con two-way binding |
| 13 | [`aplicacion-calculadora-con-@Input-@Output`](./aplicacion-calculadora-con-@Input-@Output) | Aplicaciones | Calculadora descompuesta con `@Input`/`@Output` |
| 14 | [`tienda-online`](./tienda-online) | Tienda online | Maqueta base con componentes reutilizados |
| 15 | [`tienda-online-listado-de-productos`](./tienda-online-listado-de-productos) | Tienda online | Modelo `Producto` y formulario para agregar |
| 16 | [`tienda-online-usando-Input-Output-ViewChild`](./tienda-online-usando-Input-Output-ViewChild) | Tienda online | Comunicacion padre-hijo completa |
| 17 | [`tienda-online-usando-servicios-listado-de-productos`](./tienda-online-usando-servicios-listado-de-productos) | Tienda online | Servicio como estado compartido |
| 18 | [`tienda-online-emitir-mensaje-desde-un-servicio`](./tienda-online-emitir-mensaje-desde-un-servicio) | Tienda online | Emision de eventos desde el servicio |
| 19 | [`aplicacion-presupuesto-en-angular`](./aplicacion-presupuesto-en-angular) | Integrador | Control de presupuesto con estado reactivo |

## Ruta de aprendizaje

La ruta sigue una progresion logica, en la que cada ejercicio reutiliza lo aprendido y agrega una capa nueva:

1. **Fundamentos**: estructura del proyecto, componentes, señales, rutas y pipes.
2. **Comunicacion entre componentes**: decoradores `@Input`, `@Output`, `@ViewChild` y two-way binding.
3. **Pipes, servicios y observables**: formateo de datos, inyeccion de dependencias y programacion reactiva.
4. **Aplicaciones de practica**: refactorizacion de una calculadora hasta descomponerla en componentes.
5. **Tienda online**: de una maqueta estatica a una tienda funcional con estado compartido.
6. **Proyecto integrador**: aplicacion de presupuesto que combina todos los conceptos.

---

## Etapa 1 - Fundamentos

### 1. 01-IntroduccionAngular-PDFs
Carpeta de **referencia** con el material del curso en PDF: introduccion al framework, instalacion de Node.js, instalacion de Angular CLI, creacion, actualizacion y ejecucion de proyectos, y el clasico "Hola Mundo" (con y sin modulos).

### 2. 02-Bases-Angular - Estructura y contador con señales
Primer acercamiento al framework. Analiza la estructura de carpetas que genera el CLI y crea una pagina de contador que implementa el mismo estado de dos formas para compararlas:
- **Variable clasica** (`counter = 15`).
- **Señal** (`signal(10)`) usando `signal`, `set` y `update`.

El metodo `increaseBy`/`decreaseBy` contrasta `counterSignal.update(current => current + value)` (lectura y escritura en una sola operacion) frente a `set`. Incluye el enrutado basico con `routes` y `RouterOutlet`.

**Archivos clave**: `src/app/pages/counter/counter-pages.component.ts`, `src/app/app.routes.ts`.

### 3. Tarea-Angular-01 - Pagina Hero
Pagina Hero que muestra el nombre y la edad de un superheroe de forma reactiva:
- Señales `name` e `age`, y **señales computadas** con `computed` (`heroDescription`, `capitalizeName`).
- Metodos para cambiar de Heroe (Spiderman), resetear (Ironman) y modificar la edad.
- **Redireccion de rutas** con `redirectTo` de `''` a `/hero`.
- Practica de **pipes**: `uppercase`, `date`, `currency`, `number` y `percent`.

**Archivos clave**: `src/app/pages/hero-page/hero-page.component.ts`, `src/app/app.routes.ts`.

### 4. Ejercicio-2-Output - Dragon Ball Super
Aplicacion que permite **agregar personajes** (nombre + poder) y verlos reflejados en un listado en tiempo real. Es la primera aproximacion a la comunicacion entre componentes usando la API moderna de señales:
- Hijo a padre: `output<Character>()` con `(newCharacter)`.
- Padre a hijo: `input.required<Character[]>()` y `input.required<string>()`.
- Estado global en `DragonballService` con inyeccion por `inject()`.
- **Persistencia automatica** en `localStorage` mediante `effect()`.
- Control flow `@for` con `track` y `@empty`.

**Archivos clave**: `src/app/services/dragonball.service.ts`, `src/app/components/dragonball/character-add/`, `src/app/components/dragonball/character-list/`.

---

## Etapa 2 - Comunicacion entre componentes

### 5. app-angular - Comunicacion padre-hijo con @Input
Galeria de mini-componentes de practica basica con los decoradores clasicos:
- **`@Input`**: componente `Padre` que pasa un `mensaje` al componente `Hijo`.
- **Two-way binding** con `[(ngModel)]` en `SaludarComponent`.
- **`@if`/`@else`** para control de autenticacion en `ComponenteIfComponent`.
- **`@for`** con `track` para listar y agregar tareas (`ComponenteForComponent`, `AgregarTareaComponent`).
- **Referencias de plantilla** (`#input`) y acceso al evento (`evento.target as HTMLInputElement`) en `ReplicadorComponent`.

### 6. app-angular-@Ouput - Comunicacion hijo a padre
Misma base que `app-angular` pero enfocada en el decorador **`@Output`**:
- `HijoComponent` declara `@Output() notificarPadre = new EventEmitter<string>()` y emite el mensaje con `emit()`.
- `PadreComponent` escucha el evento personalizado `(notificarPadre)` y recibe el mensaje en `recibirNotificacion()`.

**Archivos clave**: `src/app/padre/hijo/hijo.component.ts`, `src/app/padre/padre.component.ts`.

### 7. app-angular-@Viewchild - Acceso al DOM
Practica de **`@ViewChild`** con `ElementRef`: el componente accede directamente a un elemento `<input>` mediante una referencia de plantilla (`#referenciaInput`) y modifica su valor desde el codigo (`nativeElement.value = 'Texto Cambiado'`).

### 8. app-angular-@Viewchild-componente-Padre-Hijo - Acceso a un componente hijo
Evolucion del proyecto anterior: el padre obtiene una referencia al **componente hijo** con `@ViewChild(HijoComponent)` y llama a un metodo publico del hijo (`cambiarMensaje('...')`) para actualizar su estado. Demuestra que `@ViewChild` sirve tanto para el DOM como para componentes.

**Archivos clave**: `src/app/padre/padre.component.ts`, `src/app/padre/hijo/hijo.component.ts`.

---

## Etapa 3 - Pipes, servicios y observables

### 9. app-angular-pipes - Pipes y peticiones HTTP
Practica de **pipes** y del consumo de una **API externa**:
- `ejemplo-pipes`: lista de empleados formateada con `uppercase`, `date:'longDate'` y `currency:'USD'`.
- Localizacion en espanol con `registerLocaleData(localeEs, 'es')` y `LOCALE_ID`.
- `listado-usuarios`: consume `http://jsonplaceholder.typicode.com/users` con los primeros `HttpClient` y `Observable` del porfolio.
- `UsuariosService` con `@Injectable({providedIn:'root'})` y `MensajeService`.

**Archivos clave**: `src/app/ejemplo-pipes/ejemplo-pipes.component.ts`, `src/app/usuarios.service.ts`, `src/app/listado-usuarios/`.

### 10. app-angular-servicios - Servicios e inyeccion de dependencias
Introduccion a los **servicios singleton**:
- `MensajeService` expone `obtenerMensaje()` y es inyectado en el constructor de `AppComponent`.
- Se muestra el mensaje del servicio en la plantilla, demostrando la inyeccion de dependencias por constructor.

**Archivos clave**: `src/app/mensaje.service.ts`, `src/app/app.component.ts`.

### 11. app-angular-servicios-y-observable - Servicios con Observables
Combina los servicios con la **programacion reactiva**:
- `UsuariosService` devuelve `Observable<any>` mediante `HttpClient.get()`.
- `ListadoUsuariosComponent` se suscribe con `subscribe()` en `ngOnInit` y renderiza la lista con `@if`/`@for` y `track usuario.id`.

**Archivos clave**: `src/app/usuarios.service.ts`, `src/app/listado-usuarios/listado-usuarios.component.ts`.

---

## Etapa 4 - Aplicaciones de practica

### 12. aplicacion-calculadora - Calculadora basica
Calculadora simple que suma dos operandos usando **`[(ngModel)]`** y `FormsModule`. Todo el estado vive en un unico componente `CalculadoraComponent`.

### 13. aplicacion-calculadora-con-@Input-@Output - Calculadora descompuesta
Refactoriza la calculadora en **tres componentes** para poner en practica la comunicacion padre-hijo:
- `FormularioComponent` (hijo) emite el resultado con **`@Output() resultadoSuma = new EventEmitter<number>()`**.
- `CalculadoraComponent` (padre) recibe el resultado y lo pasa con **`@Input`** a `MontoResultadoComponent`.
- `ResultadoComponent` muestra el valor con `@if`/`@else`.

**Archivos clave**: `src/app/calculadora/calculadora.component.ts`, `src/app/formulario/formulario.component.ts`, `src/app/calculadora/monto-resultado/`.

---

## Etapa 5 - Tienda online

### 14. tienda-online - Maqueta inicial
Primera version: un listado fijo con tres `ProductoComponent` reutilizados (`<app-producto/>`), cada uno con `descripcion` y `precio` hardcodeados. Introduce el concepto de **reutilizacion de componentes**.

### 15. tienda-online-listado-de-productos - Modelo y formulario
Evolucion de la tienda:
- Se introduce el **modelo `Producto`** como clase TypeScript con constructor.
- El listado se genera con `@for` y `track`.
- Se agrega un **formulario** con `[(ngModel)]` que valida y agrega productos al arreglo local del componente padre.

**Archivos clave**: `src/app/producto/producto.modelo.ts`, `src/app/listado-productos/listado-productos.component.ts`.

### 16. tienda-online-usando-Input-Output-ViewChild - Comunicacion completa
La tienda se descompone en componentes reales con comunicacion padre-hijo:
- **`@Input`** para recibir el `Producto` en `ProductoComponent`.
- **`@Output`** + `EventEmitter`: el formulario emite `nuevoProducto` y el padre lo agrega.
- **`@ViewChild`** + `ElementRef`: el formulario lee los valores de los inputs directamente desde el DOM (sin `ngModel`), con `(submit)` y `preventDefault`.

**Archivos clave**: `src/app/formulario/formulario.component.ts`, `src/app/producto/producto.component.ts`.

### 17. tienda-online-usando-servicios-listado-de-productos - Estado compartido
El estado (el arreglo de productos) se mueve a un **`ProductoService` singleton**. Listado y formulario inyectan el mismo servicio en su constructor y trabajan sobre el mismo arreglo, logrando sincronizacion entre componentes.

**Archivos clave**: `src/app/producto.service.ts`.

### 18. tienda-online-emitir-mensaje-desde-un-servicio - Eventos desde el servicio
Demuestra la **comunicacion entre componentes no relacionados**: el hijo no emite hacia arriba, sino que publica un evento en el servicio (`EventEmitter` en `ProductoService`), y el listado se suscribe al servicio para reaccionar. Es el patron de mensajeria que evita pasar eventos por la jerarquia de componentes.

**Archivos clave**: `src/app/producto.service.ts`, `src/app/listado-productos/listado-productos.component.ts`.

---

## Etapa 6 - Proyecto integrador

### 19. aplicacion-presupuesto-en-angular - Control de presupuesto personal
El proyecto mas completo del porfolio. Aplicacion de finanzas personales que combina todos los conceptos aprendidos:
- **Estado reactivo compartido** con RxJS `BehaviorSubject` en `IngresoService` y `EgresoService` (metodos `agregar`/`eliminar` inmutables).
- **Suscripciones** a los observables `ingresos$`/`egresos$` en los componentes, con limpieza en `ngOnDestroy`.
- **`@Input`** en `CabeceroComponent` para recibir el presupuesto, totales y porcentaje de gasto.
- **Formulario** con `ngForm`, `(ngSubmit)` y `[(ngModel)]`, con codificacion visual verde/rojo segun el tipo de operacion y validacion visible.
- **Pipes** `currency:'MXN'` y `percent` con localizacion **`es-MX`** (`registerLocaleData` + `LOCALE_ID`).
- UI con **Bootstrap 5** y **Bootstrap Icons**.

**Archivos clave**: `src/app/app.component.ts`, `src/app/cabecero/cabecero.component.ts`, `src/app/ingreso/`, `src/app/egreso/`, `src/app/formulario/formulario.component.ts`.

---

## Stack

- **Angular 19** - componentes standalone (sin NgModules), control flow `@if`/`@for`
- **TypeScript** - tipado estricto
- **RxJS** - `Observable`, `BehaviorSubject`, `subscribe`
- **Bootstrap 5** - estilos y UI (con Bootstrap Icons en el proyecto final)
- **localStorage** - persistencia del estado (ejercicio Dragon Ball)

## Como ejecutar cada proyecto

Cada carpeta es una aplicacion Angular independiente:

```bash
cd 02-Bases-Angular        # o cualquier otro proyecto
npm install
ng serve
```

Abre `http://localhost:4200/` en el navegador.

## Aprendizajes destacados

- **Modelo mental del framework**: estructura de carpetas, componentes standalone, plantillas y enrutado.
- **Reactividad en dos generaciones del framework**: señales modernas (`signal`, `input`, `output`, `effect`, `inject`, `computed`) y decoradores clasicos (`@Input`, `@Output`, `@ViewChild`), entendiendo cuándo conviene cada enfoque.
- **Formas de compartir estado**: variables locales en un componente, `@Input`/`@Output` entre padre e hijo, servicios singletons y, finalmente, estado reactivo con `BehaviorSubject` y observables.
- **Comunicacion entre componentes no relacionados**: emision de eventos a traves de un servicio con `EventEmitter`/`Subject`.
- **Pipes y localizacion**: formateo de moneda, fechas, numeros y porcentajes con locales en espanol.
- **Consumo de APIs**: `HttpClient` con observables.
- **Buenas practicas**: suscripciones liberadas en `ngOnDestroy`, formularios validados con feedback visual y persistencia en `localStorage`.