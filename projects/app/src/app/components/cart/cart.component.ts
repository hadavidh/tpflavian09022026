import {Component, computed, input} from '@angular/core';
import {CartItem} from '../../container/app.component';
import {CurrencyPipe, JsonPipe} from "@angular/common";
import {PaginatorComponent} from "../paginator/paginator.component";

@Component({
    selector: 'cart',
    imports: [
        CurrencyPipe,
        JsonPipe,
        PaginatorComponent
    ],
    templateUrl: './cart.component.html',
    styleUrl: './cart.component.scss'
})
export class CartComponent {
    cart = input.required<CartItem[]>()

    cartTotal = computed(() => {
        const cart = this.cart()

        console.log(cart)
        return cart.reduce((pv, cv) => pv + cv.subTotal, 0)
    })
}
