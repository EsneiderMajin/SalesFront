# SalesFront

Frontend de ventas construido con Angular 6.

## Stack

- Angular 6.1 (`@angular/core`, `forms`, `router`, `common/http`, `animations`)
- Angular CLI 6.2.9
- RxJS 6.2 / Zone.js 0.8
- TypeScript 2.9 (target ES5)
- Node 10.24.1
- Testing: Karma + Jasmine (unit), Protractor (e2e)
- Lint: TSLint + Codelyzer
- CSS plano, sin frameworks de UI (sin Bootstrap ni Angular Material)

## Cómo correrlo

Requiere Node 10.x instalado (compatible con Angular CLI 6.2.9).

```bash
npm install
npx ng serve
```

La app queda disponible en [http://localhost:4200](http://localhost:4200) con recarga automática al modificar el código fuente.

> Todos los comandos de Angular CLI deben ejecutarse como `npx ng ...` (no `ng ...` a secas), para usar la versión del CLI fijada en `package.json`.

## Proxy hacia el backend

El archivo [`proxy.conf.json`](proxy.conf.json) redirige las peticiones que la app hace a `/api/*` hacia el backend real:

```json
{
  "/api": {
    "target": "http://localhost:63013",
    "secure": false
  }
}
```

Esta configuración ya está enlazada en `angular.json` (opción `proxyConfig` del target `serve`), por lo que `npx ng serve` la aplica automáticamente. El backend debe estar corriendo en `http://localhost:63013` antes de levantar el frontend.

## Pantallas

| Ruta | Componente | Descripción |
|---|---|---|
| `/` | `CrearVentaComponent` | Selección de cliente y productos, carrito con cantidad, cálculo de total en cliente y guardado de la venta (`POST /api/sales`) |
| `/sales/:id` | `DetalleVentaComponent` | Consulta el detalle de una venta ya creada (`GET /api/sales/:id`): cliente, total, fecha e ítems |

Los datos de catálogo (clientes y productos) se obtienen de `CatalogService` (`GET /api/customers`, `GET /api/products`).

## Decisiones de alcance

- **Sin NgRx ni servicios de estado global**: el estado de cada pantalla vive en el propio componente (`customers`, `products`, `cart`, `sale`, etc.), suficiente para el tamaño actual de la app.
- **Sin interceptor HTTP global**: el manejo de errores es local a cada componente mediante una propiedad `errorMsg`, poblada en el callback `error` de cada suscripción (diferenciando 400/404 de errores de red donde es sencillo hacerlo).
- **CSS plano**: sin librerías de estilos externas: estilos escritos a mano por componente (`crear-venta.component.css`, `detalle-venta.component.css`), con una paleta y criterios visuales consistentes entre ambas pantallas.
- **Dos suscripciones independientes** en `CrearVentaComponent.ngOnInit()` (clientes y productos) en vez de combinarlas con operadores tipo `forkJoin`, priorizando simplicidad sobre concisión.
- **Sintaxis compatible con Angular 6 / RxJS 6**: sin componentes standalone, sin Ivy, sin operadores encadenados estilo RxJS 5; uso de `.pipe()` solo donde es necesario.

## Flujo verificado de punta a punta

1. Levantar el backend en `http://localhost:63013`.
2. `npm install` seguido de `npx ng serve`.
3. En `http://localhost:4200/`: cargar clientes y productos desde la API, armar un carrito con al menos un producto y cantidad, y guardar la venta.
4. Tras guardar, la app muestra el `saleId` retornado y un enlace a `/sales/{{saleId}}`.
5. Al navegar a esa ruta, `DetalleVentaComponent` consulta la venta recién creada y muestra cliente, total, fecha e ítems con su subtotal.
6. Casos de error verificados: cliente/producto inactivo (400) y venta inexistente (404) muestran un mensaje visible en pantalla sin romper la navegación.

## Otros comandos

```bash
npx ng build   # build de producción en dist/
npx ng test    # unit tests con Karma
npx ng e2e     # end-to-end con Protractor
npx ng lint    # TSLint
```
