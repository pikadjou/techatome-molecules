import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServerError, TaServerErrorService } from '@ta/server';
import { ModalState } from '@ta/utils';

import { ErrorBoxModal } from '@lib/notification/components/error-box/error-box.component';
import { LAZY_SERVICE_TOKEN, TaNotificationService } from '@lib/notification/services/notification.service';

describe('ErrorBoxModal', () => {
  let component: ErrorBoxModal;
  let fixture: ComponentFixture<ErrorBoxModal>;
  let mockNotificationService: jasmine.SpyObj<TaNotificationService>;
  let mockErrorService: Partial<TaServerErrorService>;

  beforeEach(async () => {
    mockNotificationService = jasmine.createSpyObj('TaNotificationService', ['addNotification']);

    mockErrorService = {
      notifications: signal<ServerError[]>([]),
    };

    await TestBed.configureTestingModule({
      imports: [ErrorBoxModal],
      providers: [
        { provide: LAZY_SERVICE_TOKEN, useValue: mockNotificationService },
        { provide: TaServerErrorService, useValue: mockErrorService },
      ],
    })
      .overrideComponent(ErrorBoxModal, {
        set: {
          imports: [],
          template: '<div></div>',
        },
      })
      .compileComponents();

    fixture = TestBed.createComponent(ErrorBoxModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have an errorList from the error service', () => {
    expect(component.errorList).toBeDefined();
    expect(component.errorList()).toEqual([]);
  });

  it('should have a copyContent method', () => {
    expect(component.copyContent).toBeDefined();
    expect(typeof component.copyContent).toBe('function');
  });

  describe('messages', () => {
    const entity = (messages: string[], errorMessage: string): ServerError =>
      ({
        error: { message: errorMessage, name: 'ApolloError', stack: 'at new ApolloError2 (chunk.js:1:1)' },
        errorsMessage: messages.map(message => ({ message })),
        query: 'mutation CreateEstate { id }',
        variables: { id: 'secret' },
      }) as unknown as ServerError;

    it('should show the server messages when there are some', () => {
      expect(component.messages(entity(['Media not found'], 'Response not successful'))).toEqual(['Media not found']);
    });

    it('should fall back to the error message', () => {
      expect(component.messages(entity([], 'Response not successful'))).toEqual(['Response not successful']);
    });

    it('should never expose the query, the variables or the stack', () => {
      const shown = component.messages(entity(['Media not found'], 'Response not successful')).join(' ');

      expect(shown).not.toContain('mutation');
      expect(shown).not.toContain('secret');
      expect(shown).not.toContain('ApolloError2');
    });
  });

  it('should follow its modal state', () => {
    const state = new ModalState<null, null>();
    fixture.componentRef.setInput('modalState', state);

    expect(component.isOpen()).toBe(false);
    state.asked(null);
    expect(component.isOpen()).toBe(true);
    component.dismiss();
    expect(component.isOpen()).toBe(false);
  });
});
