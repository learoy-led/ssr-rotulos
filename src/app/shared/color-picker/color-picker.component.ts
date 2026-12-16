import { Component, input, output, signal } from '@angular/core';
import { Color } from '../../models/data.models';

@Component({
  selector: 'app-color-picker',
  imports: [],
  templateUrl: './color-picker.component.html',
  styleUrl: './color-picker.component.css'
})
export class ColorPickerComponent {

  colors = input.required<Color[]>()

  public selectedColor = signal<any>(null);
 

 colorChange = output<Color>();

selectColor(color: any) {
  this.selectedColor.set(color);
  this.colorChange.emit(color);
}
}
