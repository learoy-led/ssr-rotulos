import { Component, Output, EventEmitter} from '@angular/core';
import { iconPaths } from '../../data/data';
import { CommonModule } from '@angular/common';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-info-pop-up',
  imports: [CommonModule, IconComponent],
  templateUrl: './info-pop-up.component.html',
  styleUrl: './info-pop-up.component.css'
})
export class InfoPopUpComponent {

public xmarkPath:string = iconPaths.xmark

@Output() popUpClosed = new EventEmitter<void>();

public closePopUp() {
this.popUpClosed.emit();
}
}
