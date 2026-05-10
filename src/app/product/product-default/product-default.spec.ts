import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductDefault } from './product-default';

describe('ProductDefault', () => {
  let component: ProductDefault;
  let fixture: ComponentFixture<ProductDefault>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDefault]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductDefault);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
