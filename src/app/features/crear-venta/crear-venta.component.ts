import { Component, OnInit } from '@angular/core';

import { CatalogService } from '../../core/services/catalog/catalog.service';
import { SalesService } from '../../core/services/sales/sales.service';
import { Customer } from '../../core/models/customer.model';
import { Product } from '../../core/models/product.model';
import { CartItem, CreateSaleRequest } from '../../core/models/sale.model';

@Component({
  selector: 'app-crear-venta',
  templateUrl: './crear-venta.component.html',
  styleUrls: ['./crear-venta.component.css']
})
export class CrearVentaComponent implements OnInit {

  customers: Customer[] = [];
  products: Product[] = [];
  cart: CartItem[] = [];

  selectedCustomerId?: number;
  selectedProductId?: number;
  selectedQuantity = 1;

  savedSaleId?: number;
  errorMsg?: string;

  constructor(private catalogSvc: CatalogService, private salesSvc: SalesService) { }

  ngOnInit() {
    this.catalogSvc.getCustomers().subscribe(
      (customers) => this.customers = customers,
      (err) => this.errorMsg = this.extractErrorMsg(err)
    );

    this.catalogSvc.getProducts().subscribe(
      (products) => this.products = products,
      (err) => this.errorMsg = this.extractErrorMsg(err)
    );
  }

  getProductName(productId: number): string {
    const product = this.products.find((p) => p.productId === productId);
    return product ? product.name : '';
  }

  getProductPrice(productId: number): number {
    const product = this.products.find((p) => p.productId === productId);
    return product ? product.price : 0;
  }

  addToCart() {
    if (!this.selectedProductId || this.selectedQuantity <= 0) {
      return;
    }

    this.cart.push({
      productId: this.selectedProductId,
      quantity: this.selectedQuantity
    });

    this.selectedProductId = undefined;
    this.selectedQuantity = 1;
  }

  get total(): number {
    return this.cart.reduce((sum, item) => sum + item.quantity * this.getProductPrice(item.productId), 0);
  }

  guardar() {
    this.errorMsg = undefined;

    if (!this.selectedCustomerId || this.cart.length === 0) {
      this.errorMsg = 'Selecciona un cliente y agrega al menos un producto al carrito.';
      return;
    }

    const request: CreateSaleRequest = {
      customerId: this.selectedCustomerId,
      items: this.cart
    };

    this.salesSvc.create(request).subscribe(
      (result) => this.savedSaleId = result.saleId,
      (err) => this.errorMsg = this.extractErrorMsg(err)
    );
  }

  private extractErrorMsg(err: any): string {
    if (err && err.error && err.error.message) {
      return err.error.message;
    }
    return 'Ocurrió un error al procesar la solicitud.';
  }

}
