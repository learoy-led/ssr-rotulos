import { Component, OnInit, signal } from '@angular/core';
import { Category, Product } from '../../models/data.models';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { CommonModule } from '@angular/common';
import { DownloadCatalogueComponent } from '../../shared/download-catalogue/download-catalogue.component';
import { SchemaService } from '../../core/services/schema.service';
import { GetProductsService } from '../../core/services/get-products.service';
import { map, Observable } from 'rxjs';
import { FilterButtonsComponent } from '../../shared/filter-buttons/filter-buttons.component';
import { CardComponent } from '../../shared/card/card.component';
import { FilterPipe } from '../../pipes/filter.pipe';
import { FaqsComponent } from '../../shared/faqs/faqs.component';
import { CustomersComponent } from '../../shared/customers/customers.component';
import { AsideFiltersComponent } from '../../shared/aside-filters/aside-filters.component';


@Component({
  selector: 'app-detalle-categoria',
  standalone: true,
  imports: [
    CardComponent,
    CommonModule,
    DownloadCatalogueComponent,
    FilterButtonsComponent,
    RouterModule,
    FilterPipe,
    FaqsComponent,
    CustomersComponent,
    AsideFiltersComponent
  ],
  templateUrl: './detalle-categoria.component.html',
  styleUrl: './detalle-categoria.component.css',
})
export class DetalleCategoriaComponent implements OnInit {
  public categorySelectedData: Category | null = {
    type: '',
    name: '',
    slug: '',
   image: '',
    description: {
      application: '',
      custom: '',
      cost: '',
      products: '',
      metaDescription: '',
    },
    _id: '',
  };
  public pdfCatalogueVisible?: boolean;
  public isLoading: boolean = true;
  public allProducts$!: Observable<Product[]>;
public productsShown$!: Observable<Product[]>;

   public itemSelected = signal<string>('');
    public filterParam = signal<string>(''); 
    
    public applications$: any;
    public lightItems = ["Rótulos luminosos","Rótulos sin luz"]
     

  constructor(
    private route: ActivatedRoute,
    private seoService: SeoService,
    private schemaService: SchemaService,
    private getProductsService: GetProductsService
  ) 
  {}

  public ngOnInit() {
    this.route.data.subscribe(data => {
    this.categorySelectedData = data['category'];

          const title = `${this.categorySelectedData?.name} · RÓTULOS LEAROY`;
          const description =
            this.categorySelectedData?.description.metaDescription;
          const image = this.categorySelectedData?.image;
          const slug = this.categorySelectedData?.slug ?? '';
  
          this.allProducts$ = this.getProductsService.getProductsByCategory(slug)

          this.applications$ = this.allProducts$?.pipe(
  map(products => [
    ...new Set(products.map(product => product.application))
  ]) 
)

          this.productsShown$  =  this.allProducts$

          this.seoService.updateSeoDynamicTags(
            title,
            description ?? '',
            image ?? '',
            slug
          );
          this.schemaService.insertSchema(this.schemaService.getServiceSchema(title, description ?? '', slug, image ?? ''), 'schema-service')
          this.pdfCatalogueVisible =
            this.categorySelectedData?.slug === 'letras-corporeas';

        });
    //});
    // if (this.platformService.isBrowser()) {
    //   this.listenLoading();
    // }
  }

  // public listenLoading() {
  //   this.loadingService.getLoadingStatus().subscribe((isLoading) => {
  //     this.isLoading = isLoading;
  //   });
  // }

public onItemSelectedChange(item: string, filterParam: string) {
   
this.itemSelected.set(item);
this.filterParam.set(filterParam);

if (item === '') {
  this.productsShown$ = this.allProducts$
  return
} 
}


}