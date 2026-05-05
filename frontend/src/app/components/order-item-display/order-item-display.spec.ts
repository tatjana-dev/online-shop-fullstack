import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderItemDisplay } from './order-item-display';

describe('OrderItem', () => {
  let component: OrderItemDisplay;
  let fixture: ComponentFixture<OrderItemDisplay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderItemDisplay],
    }).compileComponents();

    fixture = TestBed.createComponent(OrderItemDisplay);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
