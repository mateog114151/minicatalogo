import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../models/product';

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss'
})
export class ProductList {
  @Input() products: Product[] = [];
  @Output() deleteProduct = new EventEmitter<number>();

  remove(id: number) {
    this.deleteProduct.emit(id);
  }
}