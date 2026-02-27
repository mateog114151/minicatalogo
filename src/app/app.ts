import { Component } from '@angular/core';
import { Product } from './models/product';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  products: Product[] = [];

  onProductCreated(product: Product) {
    this.products.push(product);
  }

  onDeleteProduct(id: number) {
    this.products = this.products.filter(p => p.id !== id);
  }
}