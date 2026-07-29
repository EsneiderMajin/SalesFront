# SalesFront

Frontend de un flujo simple de ventas: crear una venta (cliente + carrito de productos) y consultar el detalle de una venta ya registrada. Construido en Angular 6 como prueba técnica.

## Stack

- Angular 6.1 (`@angular/core`, `router`, `forms`, `common/http`, `animations`)
- RxJS 6.2, Zone.js 0.8, TypeScript 2.9
- Angular CLI 6.2.9
- Testing: Karma + Jasmine (unit), Protractor (e2e)
- CSS plano, sin librerías de UI (sin Bootstrap ni Angular Material)

**Requisito de versiones:** este proyecto corre sobre **Node 10.24.1**. Angular CLI 6 no es compatible con versiones de Node más recientes, por eso todos los comandos `ng` se ejecutan con `npx ng ...` en vez de tener el CLI instalado globalmente.

## Cómo correrlo

Instalar dependencias:

```bash
npm install
```

Levantar el servidor de desarrollo (con proxy hacia el backend, ver abajo):

```bash
npx ng serve
```

La app queda disponible en `http://localhost:4200`.

Compilar para producción:

```bash
npx ng build --prod
```

Correr los tests unitarios:

```bash
npx ng test
```

### Conexión con el backend

El frontend consume la API a través de rutas relativas (`/api/customers`, `/api/products`, `/api/sales`). En desarrollo, `proxy.conf.json` redirige `/api` hacia `http://localhost:63013` (configurado en `angular.json`, target `serve`). El flujo completo (listar clientes/productos, crear venta, ver detalle) fue probado en conjunto con el backend corriendo en ese puerto.

## Pantallas

### Crear venta (`/`)
`CrearVentaComponent` — carga clientes y productos desde `CatalogService`, permite armar un carrito (producto + cantidad), calcula el total en el cliente y guarda la venta con `SalesService.create()`. Si el guardado es exitoso muestra el `saleId` retornado con un link al detalle. Si falla (cliente/producto inválido, error de red), muestra el mensaje en pantalla.

### Detalle de venta (`/sales/:id`)
`DetalleVentaComponent` — lee el `id` de la ruta, consulta `SalesService.getDetail(id)` y muestra cliente, total, fecha e items de la venta en una tabla. Si la venta no existe (404) o hay error de red, muestra un mensaje diferenciado.

## Decisiones de alcance

- **Sin librerías nuevas**: solo lo que ya traía el proyecto (`HttpClientModule`, `FormsModule` con `ngModel`). No se agregó NgRx, Angular Material ni ningún manejador de estado — el estado de cada pantalla vive en su propio componente.
- **Sin interceptor HTTP global**: el manejo de errores es una variable `errorMsg` por componente, resuelta directamente en el `.subscribe()` de cada llamada. Se evitó una capa de manejo de errores centralizada por no ser necesaria en dos pantallas simples.
- **RxJS "clásico" (v6)**: las suscripciones usan `.subscribe(next, error)` directo, sin operadores encadenados innecesarios ni `forkJoin` — cada llamada a `CatalogService` (clientes, productos) se suscribe por separado para mantener el código explícito.
- **CSS plano**: estilos escritos a mano por componente, sin frameworks de UI, respetando el pedido de "diseño básico, sin librerías complejas".
- **Sin lógica en los `.spec.ts`**: se dejaron los specs generados por el CLI tal cual, ya que no se pidieron pruebas automatizadas para esta entrega.
