import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CrearVentaComponent } from './features/crear-venta/crear-venta.component';
import { DetalleVentaComponent } from './features/detalle-venta/detalle-venta.component';

const routes: Routes = [
  { path: '', component: CrearVentaComponent },
  { path: 'sales/:id', component: DetalleVentaComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
