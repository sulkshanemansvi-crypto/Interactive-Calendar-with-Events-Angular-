import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CalendarState, selectAll } from './calendar.reducer';

export const selectCalendarState = createFeatureSelector<CalendarState>('calendar');

export const selectAllEvents = createSelector(selectCalendarState, selectAll);
export const selectLoading = createSelector(selectCalendarState, s => s.loading);
export const selectError = createSelector(selectCalendarState, s => s.error);
export const selectCurrentDate = createSelector(selectCalendarState, s => new Date(s.currentDate));
export const selectView = createSelector(selectCalendarState, s => s.view);

export const selectEventsByDate = (date: string) =>
  createSelector(selectAllEvents, events => events.filter(e => e.date === date));
