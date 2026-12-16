import { Component, ElementRef, OnInit, signal, ViewChild } from '@angular/core';
import { Color, Product, Variant } from '../../models/data.models';
import { ActivatedRoute, Router } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { ItemsCarouselComponent } from '../../shared/items-carousel/items-carousel.component';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../../shared/button/button.component';
import { GetProductsService } from '../../core/services/get-products.service';
import { LoadingService } from '../../core/services/loading.service';
import { PlatformService } from '../../core/services/platform.service';
import { SchemaService } from '../../core/services/schema.service';
import { PersonalizdorComponent } from '../../shared/personalizdor/personalizdor.component';
import { CartService } from '../../core/services/cart.service';
import { ImageCompareComponent } from './components/image-compare/image-compare.component';
import { map } from 'rxjs';
import { GoboRenderComponent } from '../../shared/gobo-render/gobo-render.component';
import { PricePipe } from '../../pipes/price.pipe';
import { FormsModule } from '@angular/forms';
import { iconPaths } from '../../data/data';
import { FaqsComponent } from '../../shared/faqs/faqs.component';
import { IconsBannerComponent } from '../../shared/icons-banner/icons-banner.component';
import { VideoBannerComponent } from '../../shared/video-banner/video-banner.component';
import { CustomersComponent } from '../../shared/customers/customers.component';
import { GoboColorsComponent } from '../../shared/gobo-colors/gobo-colors.component';
import { materials } from '../../data/personalizador.data';
import { ColorPickerComponent } from '../../shared/color-picker/color-picker.component';
import { ContactLegendComponent } from '../../shared/contact-legend/contact-legend.component';
import { ProductDetailsComponent } from '../../shared/product-details/product-details.component';

@Component({
  selector: 'app-detalle-producto',
  standalone: true,
  imports: [
    ItemsCarouselComponent,
    CommonModule,
    ButtonComponent,
    PersonalizdorComponent,
    ImageCompareComponent,
    GoboRenderComponent,
    PricePipe,
    FormsModule,
    FaqsComponent,
    IconsBannerComponent,
    VideoBannerComponent,
    CustomersComponent,
    GoboColorsComponent,
    ColorPickerComponent,
    ContactLegendComponent,
    ProductDetailsComponent
  ],
  templateUrl: './detalle-producto.component.html',
  styleUrl: './detalle-producto.component.css',
})
export class DetalleProductoComponent implements OnInit {
  public categoryName: string = '';
  public categoryLength: number = 0;
  public productSelectedData: Product = {
    type: '',
    name: '',
    slug: '',
    description: '',
    material: '',
    images: [],
    design: '',
    installation: '',
    application: '',
    warranty: '',
    light: false,
    metaDescription: '',
    renderKey: '',
    categories: [],
    variants: [],
    _id: '',
  };
  public mainImageIndex: number = 0;
  public productDetailsIndex: number = 0;
  private currentRoute: string = '';
  public isLoading: boolean = true;
  public selectedVariant: Variant = {
    name: '',
    size: 0,
    price: 0,
  };
  public showCompare: boolean = true;
  public downArrow: string = iconPaths.downArrow;
  public upArrow: string = iconPaths.upArrow;
  public isAtBottom: boolean = false;
  
  public neonColors: Color[] = (materials.find(material => material.name === 'neon')!.colors).slice(2,10);
  public selectedColor = signal<any>(null);

  @ViewChild('imagesCarousel') imagesCarousel!: ElementRef<HTMLUListElement>;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private seoService: SeoService,
    private getProductsService: GetProductsService,
    private loadingService: LoadingService,
    private platformService: PlatformService,
    private schemaService: SchemaService,
    private cartService: CartService,
  ) {}


  public ngOnInit() {

    this.route.data.subscribe((data) => {
      this.productSelectedData = data['product'];

      if (this.productSelectedData?.variants?.length) {
        this.selectedVariant = this.productSelectedData.variants[0];
      }

      const title = `${this.productSelectedData.name} · RÓTULOS LEAROY`;
      const capitalizedTitle = title.charAt(0).toUpperCase() + title.slice(1);
      const description = this.productSelectedData.metaDescription;
      const image = this.productSelectedData.images[0];
      this.currentRoute = this.router.url;
      this.seoService.updateSeoDynamicTags(
        capitalizedTitle,
        description,
        image,
        this.currentRoute,
      );
      this.schemaService.insertSchema(
        this.schemaService.getServiceSchema(
          capitalizedTitle,
          description,
          this.currentRoute,
          image,
        ),
        'schema-service',
      );
  
      const category = this.productSelectedData.categories[0];
      this.categoryName = category?.name ?? '';
          
      this.getProductsService
  .getProductsByCategory(category?.slug ?? '')
  .pipe(map((products) => products.length))
  .subscribe((length) => {
    this.categoryLength = length;
  });

    });

    if (this.platformService.isBrowser()) {
      this.listenLoading();
    }
  }

  public updateProductDetails(index: number) {
    this.categoryName === 'Letras corpóreas' && this.productSelectedData.light
      ? (this.mainImageIndex = index + 2)
      : (this.mainImageIndex = index);

    this.showCompare = false;
  }

  public listenLoading() {
    this.loadingService.getLoadingStatus().subscribe((isLoading) => {
      this.isLoading = isLoading;
    });
  }

  //ver si se necesita para imágenes
  public onVariantChange(variant: Variant) {
    this.selectedVariant = variant;
  }

  public onAddToCart() {
    if (!this.productSelectedData.variants || !this.productSelectedData._id)
      return;

    const productPurchased = {
      id: this.productSelectedData._id,
      name: this.productSelectedData.name,
      image: this.productSelectedData.images[0],
      price: this.selectedVariant.price,
      variantName: this.selectedVariant.name,
      color: this.selectedColor().name,
      qty: 1,
    };

    this.cartService.addToCart(productPurchased);
    this.router.navigate(['/cart']);
  }

  public scrollToTarget() {
    if (!this.platformService.isBrowser()) return;

    const element = this.imagesCarousel.nativeElement as HTMLUListElement;
    if (!element) return;

    this.isAtBottom = !this.isAtBottom;

    element.scrollTo({
      top: this.isAtBottom ? element.scrollHeight : 0,
      behavior: 'smooth',
    });
  }

  onColorChange(color: Color) {
  this.selectedColor.set(color);
  const colorName = this.selectedColor().name.toUpperCase().replace(' ', '-')
  const index = this.productSelectedData.images.findIndex((image) => image.toUpperCase().includes(colorName))
   if (index !== -1) {
    this.mainImageIndex = index;
  }
  
}
}
