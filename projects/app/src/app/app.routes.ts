import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: 'product',
    loadChildren: () => import("./features/products/product.routes").then(r => r.ProductRoutes)
  },
  {
    path: "**",
    redirectTo: "product",
    pathMatch: "prefix"
  }
];
