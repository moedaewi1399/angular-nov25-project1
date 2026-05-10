import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Category } from '../../models/category';
import { ProductService } from '../../services/product.service';
import { Router } from '@angular/router';
import { ProductList } from '../product-list/product-list';
@Component({
  selector: 'app-new-product',
  imports: [ReactiveFormsModule,CommonModule,ProductList],
  templateUrl: './new-product.html',
  styleUrl: './new-product.scss'
})
export class NewProduct {

  fb = inject(FormBuilder);
  http = inject(HttpClient);
  router = inject(Router);
  productService = inject(ProductService);
  categories: Category[] = [];
  productForm: FormGroup;
  loading = true;
  constructor() {
    this.productForm = this.fb.group({
      productName: ['', Validators.required],
      code: ['', Validators.required],
      categoryId:['', Validators.required],
    });
  }
  submit() {
    if (this.productForm.valid) {
      const payload = this.productForm.value;
      console.log('Form payload:', payload);

      // Example POST request
      this.http.post('http://localhost:8090/products/save', payload)
        .subscribe({
          next: (res) =>{
             console.log('Product saved:', res)
            this.router.navigate(['/products']);
          },
          error: (err) => console.error('Error saving product:', err)
        });
    }
  }

   ngOnInit(): void {
    this.productService.getCategories().subscribe({
      next: (data) => {
        console.log('Categories fetched successfully', data);
        this.categories = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching products', err);
        this.loading = false;
      }
    });
  }
}
