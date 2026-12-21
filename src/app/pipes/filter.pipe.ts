import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filter',
  standalone: true
})

export class FilterPipe implements PipeTransform {

   transform<T extends {light: boolean; application: string; name: string; slug: string}>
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

if (filterParam === 'name') {
return elements.filter((el) => 
      el.name.toLowerCase().includes(elementSelected.toLowerCase())  || el.slug.toLowerCase().includes(elementSelected.toLowerCase()));    
}

return elements
}
   

}