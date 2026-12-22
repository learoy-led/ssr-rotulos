import { booleanAttribute, Component, input, output, signal } from '@angular/core';
import { Color } from '../../models/data.models';

@Component({
  selector: 'app-color-picker',
  imports: [],
  templateUrl: './color-picker.component.html',
  styleUrl: './color-picker.component.css'
})
export class ColorPickerComponent {

  colors = input.required<Color[]>()
  renderLabel = input(false, { transform: booleanAttribute })
 componentId = Math.random().toString(36).slice(2);

  public selectedColor = signal<Color | null>(null);
 

 colorChange = output<Color>();

selectColor(color: Color) {
   console.log('COLOR PICKER:', color.name);
  this.selectedColor.set(color);
  this.colorChange.emit(color);
}
}
