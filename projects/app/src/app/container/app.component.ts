import {Component, signal} from '@angular/core';
import {CartComponent} from '../components/cart/cart.component';
import {IsActiveMatchOptions, RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';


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
    CartComponent,
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  cart = signal<CartItem[]>([])
  routerLinkOptions: { exact: boolean } | IsActiveMatchOptions = {exact: false};

  onAddAction($event: Product) {
    const cart = this.cart()

    const product = cart.find(it => it.name === $event.name)
    if (product) {
      $event.qtt--
      product.qtt++
      product.subTotal = product.qtt * $event.price
      this.cart.set([...cart])
    } else {
      $event.qtt--
      this.cart.update((old) => [...old, {name: $event.name, qtt: 1, subTotal: $event.price}])
    }
  }
}

