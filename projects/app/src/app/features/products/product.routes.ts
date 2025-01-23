import {Routes} from '@angular/router';

export const ProductRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./container/product.component').then(c => c.ProductComponent),
    children: [
      {path: '', loadComponent: () => import('./components').then(c => c.ProductListComponent)},
      {
        path: 'create',
        loadComponent: () => import('./components').then(c => c.ProductCreateComponent)
      },
      {path: '**', redirectTo: '', pathMatch: "full"}
    ]
  }
]
