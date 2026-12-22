import { Component, input, output, signal } from '@angular/core';
import { ColorPickerComponent } from '../color-picker/color-picker.component';
import { Color, Filters } from '../../models/data.models';
import { materials } from '../../data/personalizador.data';

@Component({
  selector: 'app-aside-filters',
  imports: [ColorPickerComponent],
  templateUrl: './aside-filters.component.html',
  styleUrl: './aside-filters.component.css'
})
export class AsideFiltersComponent {

public applications = input<string[] | null>(null);
public neonColors: Color[] = (materials.find(material => material.name === 'neon')!.colors).slice(2,10);

public itemSelected = output<{item: string; filterParam: string}>();
  
public onApplicationChange(application: string) {
    this.itemSelected.emit({
    item: application,
    filterParam: 'application'
  });
}

public onColorChange(color: Color | null) {
   console.log('ASIDE:', color?.name);
    this.itemSelected.emit({
    item: color?.name ?? '',
    filterParam: 'color'
  });
}

  public orderItems(order:string) {}
  public removeFilters() {}


}
