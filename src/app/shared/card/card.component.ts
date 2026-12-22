import { Component, Input, OnInit, signal } from '@angular/core';
import {  Category, Color, Product } from '../../models/data.models';
import { AltPipe } from '../../pipes/alt.pipe';
import { PricePipe } from '../../pipes/price.pipe';
import { CloudinaryPipe } from '../../pipes/cloudinary.pipe';
import { ColorPickerComponent } from '../color-picker/color-picker.component';
import { materials } from '../../data/personalizador.data';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-card',
  imports: [AltPipe, PricePipe, CloudinaryPipe, ColorPickerComponent, RouterModule],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css'
})
export class CardComponent implements OnInit {

@Input() product!: Product
public neonColors: Color[] = (materials.find(material => material.name === 'neon')!.colors).slice(2,10);
public categorySlug: string = '';


get mainVariant() {
  return this.product?.variants?.[0] 
}

public mainVariantPrice: number = 0;
public mainImageIndex: number = 0;
public selectedColor = signal<Color | null>(null);

public ngOnInit() {
if(this.mainVariant) {
this.product.renderKey && this.product.renderKey !== 'neon' && this.product.renderKey !== 'proyector' ?
this.mainVariantPrice = this.mainVariant?.price * 10 :
this.mainVariantPrice = this.mainVariant?.price
}
this.categorySlug = this.product.categories[0].slug;
}
 

   changeProductImage(color: Color) {
     console.log('CARD:', color.name);
  this.selectedColor.set(color);
  const colorName = color.name.toUpperCase().replace(' ', '-')
  const index = this.product.images.findIndex((image) => image.toUpperCase().includes(colorName))
   if (index !== -1) {
    this.mainImageIndex = index;
  }
  
}

}
