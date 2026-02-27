import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { App } from './app';
import { ProductForm } from './product-form/product-form';
import { ProductList } from './product-list/product-list';

@NgModule({
  declarations: [
    App,
    ProductForm,
    ProductList
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  bootstrap: [App]
})
export class AppModule { }