import { Pipe, PipeTransform } from '@angular/core';
import { Color } from '../models/data.models';

@Pipe({
  name: 'filter',
  standalone: true
})

export class FilterPipe implements PipeTransform {

   transform<T extends {light: boolean; application: string; name: string; slug: string; colors?: Color[]}>
   (
    elements: T[] | null,
    elementSelected: string,
    filterParam: string,
  ): T[] | null {
    if (!elements) return null;
if (!elementSelected) return elements;

if (filterParam === 'light') {
return elementSelected.toLowerCase() === 'rótulos luminosos' ? elements.filter(el => el.light) :  elements.filter(el => !el.light)
}

if (filterParam === 'application') {
  return elements.filter(el => el.application === elementSelected);
}
console.log('filterParam es', filterParam)
if(filterParam === 'color') {
  return elements.filter((el) => el.colors?.some((col) => col.name === elementSelected));    
}

if (filterParam === 'name') {
return elements.filter((el) => 
      el.name.toLowerCase().includes(elementSelected.toLowerCase())  || el.slug.toLowerCase().includes(elementSelected.toLowerCase()));    
}


return elements
}
   

}