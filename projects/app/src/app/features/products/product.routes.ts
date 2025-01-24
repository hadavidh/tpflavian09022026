import {Routes} from '@angular/router';
import {ProductService} from './services/product.service';

export const ProductRoutes: Routes = [
  {
    path: '',
    providers: [ProductService],
    loadComponent: () => import('./container/product.component').then(c => c.ProductComponent),
    children: [
      {path: '', loadComponent: () => import('./components').then(c => c.ProductListComponent)},
      {
        path: 'create',
        loadComponent: () => import('./components').then(c => c.ProductCreateComponent)
      },
      {path: 'edit/:id', loadComponent: () => import('./components').then(c => c.ProductEditComponent)},
      {path: '**', redirectTo: '', pathMatch: "full"}
    ]
  }
]
