import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CrearVentaComponent } from './features/crear-venta/crear-venta.component';
import { DetalleVentaComponent } from './features/detalle-venta/detalle-venta.component';

@NgModule({
  declarations: [
    AppComponent,
    CrearVentaComponent,
    DetalleVentaComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
