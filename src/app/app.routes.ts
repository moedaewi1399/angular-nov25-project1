import { Routes,RouterLink } from '@angular/router';
import { NewProduct } from './product/new-product/new-product';
import { ProductDetail } from './product/product-detail/product-detail';
import { NotFound } from './not-found/not-found';
import { ProductDefault } from './product/product-default/product-default';

export const routes: Routes = [
    { path: '', redirectTo: 'products', pathMatch: 'full' },
    
    {
        path: 'products',
        loadComponent: () => import('./product/product-list/product-list').then(m => m.ProductList),
        children:[
            {
                    path:'product-detail/:id',
                    component: ProductDetail
                },
            {
                path: 'product-default',
                component: ProductDefault
            }
        ]
    },
    {
        path: 'new-product',
        component: NewProduct
    },
    { path:'**', component: NotFound},
];
