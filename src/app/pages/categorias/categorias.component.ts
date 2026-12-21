import { Component, OnInit } from '@angular/core';
import { Category, Product } from '../../models/data.models';
import { forkJoin, map, Observable, switchMap } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FilterButtonsComponent } from '../../shared/filter-buttons/filter-buttons.component';
import { FilterPipe } from '../../pipes/filter.pipe';
import { GetProductsService } from '../../core/services/get-products.service';
import { CardComponent } from '../../shared/card/card.component';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-categorias',
      standalone: true,
    imports: [CommonModule, FilterButtonsComponent, FilterPipe, CardComponent, RouterModule],
    templateUrl: './categorias.component.html',
    styleUrl: './categorias.component.css'
})
export class CategoriasComponent implements OnInit {

public categories$?: Observable <Category[]>;
public itemSelected: string = ''
    
public productsInCategory$?: Observable <Product[]>
private productsCache = new Map<string, Observable<Product[]>>();

public lightParams = ["Rótulos luminosos", "Rótulos sin luz"]

  constructor(private getProductsService: GetProductsService  ){} 

  ngOnInit() {
     this.categories$ = this.getProductsService.getCategories().pipe(
    switchMap(categories =>
      forkJoin(
        categories.map(category =>
          this.getProductsInCategory(category.slug).pipe(
            map(products => ({
              ...category,
              products
            }))
          )
        )
      )
    ),
    map(categories =>
      categories.filter(category => category.products.length > 0).sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER))
    )
  );
  }


  public getProductsInCategory(categorySlug: string): Observable<Product[]> {
  if (!this.productsCache.has(categorySlug)) {
    this.productsCache.set(categorySlug, this.getProductsService.getProductsByCategory(categorySlug));
  }
  return this.productsCache.get(categorySlug)!;
}

  public onFilterChange(item: string) {
this.itemSelected = item;
 }
 }
