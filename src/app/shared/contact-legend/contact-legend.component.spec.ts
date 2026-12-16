import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactLegendComponent } from './contact-legend.component';

describe('ContactLegendComponent', () => {
  let component: ContactLegendComponent;
  let fixture: ComponentFixture<ContactLegendComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactLegendComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactLegendComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
