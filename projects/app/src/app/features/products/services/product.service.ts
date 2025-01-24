import {inject, Injectable, signal} from '@angular/core';
import {Product} from '../../../container/app.component';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {lastValueFrom, switchMap} from 'rxjs';

@Injectable()
export class ProductService {
  private $http = inject(HttpClient)

  private _products = signal<Product[]>([])

  get products() {
    return this._products.asReadonly()
  }

  addProduct(product: Product) {
    this._products.update((old) => [...old, product])
  }

  async findAll(_page: number = 1, _limit: number = 5) {
    const headers = new HttpHeaders().append("Authorization", `Bearer 1234`)
    const params = new HttpParams().appendAll({_page, _limit})
    const response = await lastValueFrom(this.$http.get<Product[]>("http://localhost:3000/products", {
      headers,
      params,
      observe: "response"
    }))

    const total = parseInt(response.headers.get("X-Total-Count")!)

    this._products.set([...response.body!])

    return {total, products: response.body!}
  }

  demo() {
    return this.$http.get<any>("http://localhost:3000/users/1").pipe(
      switchMap(user => this.$http.get<Product[]>("http://localhost:3000/products"))
    )
  }
}
