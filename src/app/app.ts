import { Component, signal } from '@angular/core';
import { RouterOutlet,RouterLink, RouterLinkActive } from '@angular/router';
import { ProductList } from "./product/product-list/product-list";
import { NewProduct } from "./product/new-product/new-product";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProductList, NewProduct,RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('wms-app');
}
