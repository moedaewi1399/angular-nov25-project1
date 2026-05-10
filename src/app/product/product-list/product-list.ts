import { Component, effect, inject, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';
import { CommonModule } from '@angular/common';
import { RouterLink,RouterOutlet } from '@angular/router';




@Component({
  selector: 'app-product-list',
  imports: [CommonModule, RouterLink, RouterOutlet],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss'
})
export class ProductList {

  productService = inject(ProductService);
   products = this.productService.products;
  
  loading = true;

  constructor() {
    this.productService.getProducts();
  }

  logEffect = effect(() => {
    console.log('Products changed:', this.products());
  });
 
}
