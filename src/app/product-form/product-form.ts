import { Component, EventEmitter, Output } from '@angular/core';
import { Product } from '../models/product';

@Component({
  selector: 'app-product-form',
  standalone: false,
  templateUrl: './product-form.html',
  styleUrl: './product-form.scss'
})
export class ProductForm {
  @Output() productCreated = new EventEmitter<Product>();

  name: string = '';
  price: number = 0;

  addProduct() {
    if (!this.name || this.price <= 0) return;

    const newProduct: Product = {
      id: Date.now(),
      name: this.name,
      price: this.price
    };

    this.productCreated.emit(newProduct);
    this.name = '';
    this.price = 0;
  }
}