import {Component, signal} from '@angular/core';
import {ProductListComponent} from '../components/product-list/product-list.component';
import {CartComponent} from '../components/cart/cart.component';


export interface Product {
  id: number,
  name: string,
  description: string,
  price: number,
  active: boolean,
  isSale: boolean
  qtt: number
}

export interface CartItem {
  name: string,
  qtt: number,
  subTotal: number
}

export interface Cart {
  items: CartItem[],
  total: number
}

@Component({
  selector: 'app-root',
  imports: [
    ProductListComponent,
    CartComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  cart = signal<CartItem[]>([])

  onAddAction($event: Product) {
    const cart = this.cart()

    console.log(cart)

    const product = cart.find(it => it.name === $event.name)
    if (product) {
      $event.qtt--
      product.qtt++
      product.subTotal = product.qtt * $event.price
      this.cart.set([...cart])
    } else {
      this.cart.update((old) => [...old, {name: $event.name, qtt: 1, subTotal: $event.price}])
    }
  }
}

