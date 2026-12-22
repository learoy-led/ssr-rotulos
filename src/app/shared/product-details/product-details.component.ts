import { Component, input } from '@angular/core';
import { Product } from '../../models/data.models';
import { IconComponent } from '../icon/icon.component';
import { iconPaths } from '../../data/data';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-details',
  imports: [IconComponent, CommonModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent {

productDetails = input.required<Product>()

public materialPath: string= iconPaths.material
public installationPath: string= iconPaths.installation
public warrantyPath: string= iconPaths.warranty

}
