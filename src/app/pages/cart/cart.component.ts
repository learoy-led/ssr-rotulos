import { Component, computed, OnInit } from '@angular/core';
import { ButtonComponent } from '../../shared/button/button.component';
import { ProductPurchased } from '../../models/data.models';
import { CartService } from '../../core/services/cart.service';
import { PricePipe } from '../../pipes/price.pipe';
import { iconPaths } from '../../data/data';
import { CommonModule } from '@angular/common';
import { SeoService } from '../../core/services/seo.service';
import { InfoPopUpComponent } from '../../shared/info-pop-up/info-pop-up.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [ButtonComponent, PricePipe, CommonModule, InfoPopUpComponent],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {

  public isEmpty = computed(() => this.cartService.items().length === 0);
  public binPath = iconPaths.bin
  public showInfoPopUp = false

  getSvgSrc(svg: string): string {
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}


  constructor(public cartService: CartService, private seoService: SeoService, private router: Router) {}  

    
      ngOnInit() {    
     this.seoService.noRobots();
    }


public onIncreaseQty(product: ProductPurchased) {
 this.cartService.addToCart({
    ...product,
    qty: 1 
  });
}

public onReduceQty(product: ProductPurchased) {
   if (product.qty > 1) {
    this.cartService.addToCart({
      ...product,
      qty: -1 // restas 1
    });
  } else {
    this.onRemoveItem(product);
  }
}

public onRemoveItem(product: ProductPurchased) {
  this.cartService.removeFromCart(product);
}

public finalizarPedido() {
  const avisoVisto = sessionStorage.getItem('avisoNavidad');

   if (avisoVisto) {
    this.router.navigate(['/checkout']);
  } else {
    this.showInfoPopUp = true;
  }
}

public cerrarAviso() {

  sessionStorage.setItem('avisoNavidad', 'true');
  this.showInfoPopUp = false;

  this.router.navigate(['/checkout']);
}

}

