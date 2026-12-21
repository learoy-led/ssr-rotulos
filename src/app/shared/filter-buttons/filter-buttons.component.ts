import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-filter-buttons',
      standalone: true,
    imports: [CommonModule],
    templateUrl: './filter-buttons.component.html',
    styleUrl: './filter-buttons.component.css'
})

export class FilterButtonsComponent {

@Input() items: string[] = [];
@Input() itemSelected: string = '';

@Output() itemSelectedUpdate = new EventEmitter<string>()

public updateFilter(item: string) {
  this.itemSelectedUpdate.emit(item)
};

}
