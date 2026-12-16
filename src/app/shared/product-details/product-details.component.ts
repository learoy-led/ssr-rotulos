import { Component, input } from '@angular/core';
import { Product } from '../../models/data.models';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent {

productDetails = input.required<Product>()

}
