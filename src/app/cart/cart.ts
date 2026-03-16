import { Component } from '@angular/core';
import { OrderRow } from '../models/OrderRow';
import { environment } from '../../environments/environments';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  cart: OrderRow[] = JSON.parse(localStorage.getItem("cart") || "[]");

  decreaseQuantity(index: number) {
    const foundProduct = this.cart[index];
    foundProduct.quantity--;
    if (foundProduct.quantity === 0) {
      this.cart.splice(index,1);
    }
    localStorage.setItem("cart", JSON.stringify(this.cart));
  }

  increaseQuantity(index: number) {
    this.cart[index].quantity++;
    localStorage.setItem("cart", JSON.stringify(this.cart));
  }

  removeProduct(index: number) {
    this.cart.splice(index,1);
    localStorage.setItem("cart", JSON.stringify(this.cart));
  }

  order() {
    fetch(environment.backendUrl + "/orders?personId=1", {
      method: "POST",
      body: JSON.stringify(this.cart.map(cp => ({quantity: cp.quantity, productId: cp.product.id}))),
      headers: {
        "Content-Type": "application/json"
      }
    }).then(res => res.json())
      .then(json => alert(`
        Edukalt tellimus ID-ga ${json.id} sisestatud, kogusummas ${json.total}`))
  }
}
