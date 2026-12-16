import { Component, input } from '@angular/core';

@Component({
  selector: 'app-contact-legend',
  imports: [],
  templateUrl: './contact-legend.component.html',
  styleUrl: './contact-legend.component.css'
})
export class ContactLegendComponent {
legend = input.required<string>()
}
