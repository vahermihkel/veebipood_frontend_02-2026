import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Product } from '../../models/Product';
import { environment } from '../../../environments/environments';

@Component({
  selector: 'app-manage-products',
  imports: [],
  templateUrl: './manage-products.html',
  styleUrl: './manage-products.css',
})
export class ManageProducts {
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
}
