import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { SalesService } from '../../core/services/sales/sales.service';
import { SaleDetail } from '../../core/models/sale.model';

@Component({
  selector: 'app-detalle-venta',
  templateUrl: './detalle-venta.component.html',
  styleUrls: ['./detalle-venta.component.css']
})
export class DetalleVentaComponent implements OnInit {

  sale?: SaleDetail;
  errorMsg?: string;

  constructor(private route: ActivatedRoute, private salesSvc: SalesService) { }

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = Number(idParam);

    this.salesSvc.getDetail(id).subscribe(
      (sale) => this.sale = sale,
      (err) => {
        if (err && err.status === 404) {
          this.errorMsg = 'Venta no encontrada.';
        } else {
          this.errorMsg = 'Ocurrió un error al cargar la venta.';
        }
      }
    );
  }

}
