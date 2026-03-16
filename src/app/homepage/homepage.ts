import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Product } from '../models/Product';
import { OrderRow } from '../models/OrderRow';
import { environment } from '../../environments/environments';

@Component({
  selector: 'app-homepage',
  imports: [],
  templateUrl: './homepage.html',
  styleUrl: './homepage.css',
})
export class Homepage implements OnInit {
  products: Product[] = [];

  private detectChange = inject(ChangeDetectorRef);

  ngOnInit() {
    fetch(environment.backendUrl + "/products")
      .then(res => res.json())
      .then(json => {
        this.products = json;
        this.detectChange.detectChanges();
      })
  }

  addToCart(clickedProduct: Product) {
    const cart: OrderRow[] = JSON.parse(localStorage.getItem("cart") || "[]");
    const found = cart.find(cartProduct => cartProduct.product.id === clickedProduct.id);
    if (found) {
      found.quantity++;
    } else {
      cart.push({product: clickedProduct, quantity: 1});
    }
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  // LocalStorage --> parem klõps -> inspect -> application
  // sinna array panekuks:
  // 1. võtma vana seisu (localStorage.getItem)
  // 2. kui on tühi (null), siis võta tühi array (|| [])
  // 3. jutumärgid võtame ära (JSON.parse)
  // 4. otsime üles kas on toode juba ostukorvis
  // 5. kui on, siis suurendame kogust
  // 6. kui ei ole, lisame kogusega 1
  // 7. paneme jutumärgid tagasi (JSON.stringify)
  // 8. paneme tagasi localStorage-sse (localStorage.setItem)

}
