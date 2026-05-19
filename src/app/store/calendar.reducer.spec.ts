import { calendarReducer, initialState } from './calendar.reducer';
import * as CalendarActions from './calendar.actions';
import { CalendarEvent } from '../models/event.model';

const mockEvent: CalendarEvent = {
  id: '1', title: 'Test', date: '2025-05-19',
  startTime: '09:00', endTime: '10:00', color: '#3f51b5',
};

describe('Calendar Reducer', () => {
  it('should return the initial state', () => {
    const state = calendarReducer(undefined, { type: '@@INIT' } as any);
    expect(state).toEqual(initialState);
  });

  it('loadEvents should set loading=true', () => {
    const state = calendarReducer(initialState, CalendarActions.loadEvents());
    expect(state.loading).toBeTrue();
  });

  it('loadEventsSuccess should populate events', () => {
    const state = calendarReducer(initialState, CalendarActions.loadEventsSuccess({ events: [mockEvent] }));
    expect(state.ids.length).toBe(1);
    expect(state.loading).toBeFalse();
  });

  it('createEventSuccess should add event', () => {
    const state = calendarReducer(initialState, CalendarActions.createEventSuccess({ event: mockEvent }));
    expect(state.ids).toContain('1');
  });

  it('deleteEventSuccess should remove event', () => {
    const loaded = calendarReducer(initialState, CalendarActions.loadEventsSuccess({ events: [mockEvent] }));
    const state = calendarReducer(loaded, CalendarActions.deleteEventSuccess({ id: '1' }));
    expect(state.ids.length).toBe(0);
  });

  it('setView should change view', () => {
    const state = calendarReducer(initialState, CalendarActions.setView({ view: 'week' }));
    expect(state.view).toBe('week');
  });
});
