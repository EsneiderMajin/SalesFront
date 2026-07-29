export interface CartItem {
  productId: number;
  quantity: number;
}

export interface CreateSaleRequest {
  customerId: number;
  items: CartItem[];
}

export interface SaleDetailItem {
  productName: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface SaleDetail {
  saleId: number;
  customerName: string;
  totalAmount: number;
  createdAt: string;
  items: SaleDetailItem[];
}
