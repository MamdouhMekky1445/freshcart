import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Brandcomponent } from './brandcomponent';

describe('Brandcomponent', () => {
  let component: Brandcomponent;
  let fixture: ComponentFixture<Brandcomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Brandcomponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Brandcomponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
