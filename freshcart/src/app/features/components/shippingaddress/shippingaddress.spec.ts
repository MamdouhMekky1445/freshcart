import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Shippingaddress } from './shippingaddress';

describe('Shippingaddress', () => {
  let component: Shippingaddress;
  let fixture: ComponentFixture<Shippingaddress>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Shippingaddress]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Shippingaddress);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
