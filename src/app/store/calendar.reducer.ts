import { createReducer, on } from '@ngrx/store';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { CalendarEvent } from '../models/event.model';
import * as CalendarActions from './calendar.actions';

export interface CalendarState extends EntityState<CalendarEvent> {
  loading: boolean;
  error: string | null;
  currentDate: string;
  view: 'month' | 'week' | 'day';
}

export const adapter: EntityAdapter<CalendarEvent> = createEntityAdapter<CalendarEvent>();

export const initialState: CalendarState = adapter.getInitialState({
  loading: false,
  error: null,
  currentDate: new Date().toISOString(),
  view: 'month',
});

export const calendarReducer = createReducer(
  initialState,

  // Load
  on(CalendarActions.loadEvents, state => ({ ...state, loading: true })),
  on(CalendarActions.loadEventsSuccess, (state, { events }) =>
    adapter.setAll(events, { ...state, loading: false, error: null })
  ),
  on(CalendarActions.loadEventsFailure, (state, { error }) => ({ ...state, loading: false, error })),

  // Create
  on(CalendarActions.createEventSuccess, (state, { event }) => adapter.addOne(event, state)),

  // Update
  on(CalendarActions.updateEventSuccess, (state, { event }) =>
    adapter.updateOne({ id: event.id, changes: event }, state)
  ),

  // Delete
  on(CalendarActions.deleteEventSuccess, (state, { id }) => adapter.removeOne(id, state)),

  // UI
  on(CalendarActions.setCurrentDate, (state, { date }) => ({ ...state, currentDate: date.toISOString() })),
  on(CalendarActions.setView, (state, { view }) => ({ ...state, view })),
);

export const { selectAll, selectEntities, selectIds, selectTotal } = adapter.getSelectors();
