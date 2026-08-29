# Control de Presupuesto Personal

Aplicación web desarrollada con **Angular 19** para administrar finanzas personales. Permite registrar ingresos y egresos, consultar en todo momento el presupuesto disponible, los totales por categoría y el porcentaje de gasto, todo en tiempo real y con formato de pesos mexicanos (MXN).

## Características

- Registro de movimientos financieros mediante un formulario con seleccion de operacion (ingreso o egreso).
- Cabecero informativo que muestra en tiempo real el presupuesto disponible, el total de ingresos, el total de egresos y el porcentaje de gasto acumulado.
- Listado de ingresos y egresos con montos en pesos mexicanos (MXN) y boton para eliminar cada elemento.
- Porcentaje individual de cada egreso respecto al ingreso total.
- Codificacion visual por tipo de operacion: verde para ingresos y rojo para egresos.
- Estado compartido entre componentes mediante servicios reactivos (`BehaviorSubject` de RxJS).
- Localizacion en espanol (es-MX) para el formato correcto de moneda y porcentaje.
- Interfaz responsiva construida con Bootstrap 5 e iconos de Bootstrap Icons.

## Tecnologias

| Tecnologia | Version | Proposito |
| --- | --- | --- |
| Angular | 19.2 | Framework principal (componentes standalone) |
| TypeScript | 5.7 | Lenguaje de desarrollo |
| RxJS | 7.8 | Estado reactivo compartido entre componentes |
| Bootstrap | 5.3 | Estilos e interfaz de usuario |
| Bootstrap Icons | 1.13 | Iconografia de la interfaz |
| Karma + Jasmine | 6.4 / 5.6 | Pruebas unitarias |

## Arquitectura

La aplicacion usa componentes **standalone** de Angular (sin modulos) y comparte el estado a traves de servicios singletons con `BehaviorSubject`. Los totales se calculan reactivamente desde las suscripciones a los servicios, por lo que la interfaz se actualiza al anadir o eliminar cualquier movimiento.

### Componentes

| Componente | Responsabilidad |
| --- | --- |
| `AppComponent` | Orquesta la vista y calcula los totales globales del presupuesto |
| `CabeceroComponent` | Muestra presupuesto disponible, ingresos, egresos y porcentaje de gasto |
| `FormularioComponent` | Captura descripcion y valor, valida el formulario y agrega el movimiento |
| `IngresoComponent` | Lista los ingresos registrados y permite eliminarlos |
| `EgresoComponent` | Lista los egresos y muestra el porcentaje de cada uno sobre el ingreso total |

### Servicios

| Servicio | Responsabilidad |
| --- | --- |
| `IngresoService` | Gestiona el estado reactivo de los ingresos (agregar y eliminar) |
| `EgresoService` | Gestiona el estado reactivo de los egresos (agregar y eliminar) |

### Estructura del proyecto

```
src/
  app/
    cabecero/        # Cabecero con resumen del presupuesto
    formulario/      # Formulario para registrar movimientos
    ingreso/         # Modelo, servicio y listado de ingresos
    egreso/          # Modelo, servicio y listado de egresos
    app.config.ts    # Configuracion de providers (router, localizacion)
    app.routes.ts    # Rutas de la aplicacion
    main.ts          # Bootstrap de la aplicacion con localizacion es-MX
```

## Requisitos previos

- Node.js 20 o superior
- Angular CLI 19 (`npm install -g @angular/cli`)

## Puesta en marcha

Instalar dependencias:

```bash
npm install
```

Levantar el servidor de desarrollo en `http://localhost:4200/`:

```bash
ng serve
```

La aplicacion se recarga automaticamente al modificar cualquier archivo fuente.

## Compilacion para produccion

```bash
ng build
```

Los artefactos de compilacion se generan en el directorio `dist/`.

## Pruebas unitarias

```bash
ng test
```

Las pruebas se ejecutan con el runner de Karma y Jasmine.

## Despliegue

Este proyecto esta preparado para publicarse en GitHub Pages. Para ello, compila en produccion y publica el contenido de `dist/aplicacion-presupuesto-en-angular` en la rama correspondiente, o conecta el repositorio a una plataforma de hosting estatica (Netlify, Vercel, Firebase Hosting, etc.).