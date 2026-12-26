import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListComponent } from '@lib/menu/components/list/list.component';
import { MenuIcon } from '@lib/menu/models/menu/item/icon';
import { Menu } from '@lib/menu/models/menu/menu';

@Component({
  imports: [ListComponent],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: '<ta-list [menu]="menu"></ta-list>',
})
class TestHostComponent {
  menu = new Menu<MenuIcon>({
    elements: [
      new MenuIcon({ key: 'item1', label: 'Item 1', icon: 'home' }),
      new MenuIcon({ key: 'item2', label: 'Item 2', icon: 'settings' }),
    ],
    direction: 'vertical',
  });
}

describe('ListComponent', () => {
  let component: ListComponent;
  let fixture: ComponentFixture<TestHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    component = fixture.debugElement.children[0].componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should receive menu input', () => {
    expect(component.menu()).toBeTruthy();
    expect(component.menu().elements.length).toBe(2);
  });

  it('should have the correct menu direction', () => {
    expect(component.menu().direction).toBe('vertical');
  });
});
