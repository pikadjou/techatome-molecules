import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';

import { BehaviorSubject } from 'rxjs';
import { TranslateFakeLoader, TranslateLoader, TranslateModule } from '@ngx-translate/core';

import { Preset } from '@lib/features/features/grid/models/types';
import { TaGridInstanceService } from '@lib/features/features/grid/services/grid-instance.service';
import { TaGridControlComponent } from '@lib/features/features/grid/components/control/control.component';

describe('TaGridControlComponent', () => {
  let component: TaGridControlComponent;
  let fixture: ComponentFixture<TaGridControlComponent>;
  let mockInstanceService: jasmine.SpyObj<TaGridInstanceService<any>>;
  let mockDialog: jasmine.SpyObj<MatDialog>;
  let mockGridData: any;

  beforeEach(async () => {
    mockGridData = {
      scope: 'test-grid',
      isReady$: new BehaviorSubject(false),
      isDataReady$: new BehaviorSubject(false),
      data: () => [],
      dataByGroup: () => [{ key: '', data: [] }],
      isGroup: () => false,
      displayType: jasmine.createSpy('displayType').and.returnValue('card'),
      groupBy: () => null,
      table: null,
      cols: {},
      filters: null,
      tableHtml: null,
      rowClicked$: new BehaviorSubject(null),
      totalItems: jasmine.createSpy('totalItems').and.returnValue(0),
      switchView: jasmine.createSpy('switchView'),
      setGroupBy: jasmine.createSpy('setGroupBy'),
      clearGroupBy: jasmine.createSpy('clearGroupBy'),
    };

    mockInstanceService = jasmine.createSpyObj('TaGridInstanceService', ['get', 'create', 'has']);
    mockInstanceService.get.and.returnValue(mockGridData);

    mockDialog = jasmine.createSpyObj('MatDialog', ['open']);

    await TestBed.configureTestingModule({
      imports: [
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: TranslateFakeLoader },
        }),
        TaGridControlComponent,
      ],
      providers: [
        { provide: TaGridInstanceService, useValue: mockInstanceService },
        { provide: MatDialog, useValue: mockDialog },
      ],
    })
      .overrideComponent(TaGridControlComponent, {
        set: { template: '' },
      })
      .compileComponents();

    fixture = TestBed.createComponent(TaGridControlComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('gridId', 'test-grid');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default show input', () => {
    const show = component.show();
    expect(show.switchView).toBeTrue();
    expect(show.filters).toBeTrue();
    expect(show.preset).toBeTrue();
  });

  describe('switchView', () => {
    it('should call grid.switchView with the given type', () => {
      component.switchView('grid');
      expect(mockGridData.switchView).toHaveBeenCalledWith('grid');
    });

    it('should call grid.switchView with card type', () => {
      component.switchView('card');
      expect(mockGridData.switchView).toHaveBeenCalledWith('card');
    });
  });

  describe('openFilters', () => {
    it('should open the dialog', () => {
      component.openFilters();
      expect(mockDialog.open).toHaveBeenCalled();
    });
  });

  describe('setPreset', () => {
    it('should call grid.filters.apply when filters exist', () => {
      mockGridData.filters = { apply: jasmine.createSpy('apply') };
      const preset: Preset = { name: 'Active', filters: [{ field: 'status', type: '=', value: 'active' }] };

      component.setPreset(preset);

      expect(mockGridData.filters.apply).toHaveBeenCalledWith(preset.filters);
    });
  });

  describe('toggleSortDir', () => {
    const tableSortedBy = (field: string | null, dir: 'asc' | 'desc') => ({
      setSort: jasmine.createSpy('setSort'),
      sortDir: () => dir,
      sortField: () => field,
    });

    it('should reverse the direction and keep the sorted column', () => {
      mockGridData.table = tableSortedBy('price', 'asc');

      component.toggleSortDir();

      expect(mockGridData.table.setSort).toHaveBeenCalledOnceWith('price', 'desc');
    });

    it('should go back to ascending from descending', () => {
      mockGridData.table = tableSortedBy('price', 'desc');

      component.toggleSortDir();

      expect(mockGridData.table.setSort).toHaveBeenCalledOnceWith('price', 'asc');
    });

    it('should do nothing when no sort is active', () => {
      mockGridData.table = tableSortedBy(null, 'asc');

      component.toggleSortDir();

      expect(mockGridData.table.setSort).not.toHaveBeenCalled();
    });
  });

  describe('chooseSort', () => {
    it('should apply the sort then close the menu', () => {
      const setSort = jasmine.createSpy('setSort');
      mockGridData.table = { setSort, sortDir: () => 'asc', sortField: () => null };
      const panel = { close: jasmine.createSpy('close') };

      component.chooseSort('rent', panel);

      expect(setSort).toHaveBeenCalledWith('rent', 'asc');
      expect(panel.close).toHaveBeenCalled();
    });

    it('should close the menu when the sort is cleared', () => {
      mockGridData.table = { setSort: jasmine.createSpy('setSort'), sortDir: () => 'asc', sortField: () => 'rent' };
      const panel = { close: jasmine.createSpy('close') };

      component.chooseSort(null, panel);

      expect(mockGridData.table.setSort).toHaveBeenCalledWith(null, 'asc');
      expect(panel.close).toHaveBeenCalled();
    });
  });
});
