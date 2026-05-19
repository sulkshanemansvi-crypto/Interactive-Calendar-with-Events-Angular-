import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, mergeMap, catchError } from 'rxjs/operators';
import { EventService } from '../services/event.service';
import * as CalendarActions from './calendar.actions';

export class CalendarEffects {
  private actions$ = inject(Actions);
  private eventService = inject(EventService);

  loadEvents$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CalendarActions.loadEvents),
      mergeMap(() =>
        this.eventService.getEvents().pipe(
          map(events => CalendarActions.loadEventsSuccess({ events })),
          catchError(error => of(CalendarActions.loadEventsFailure({ error: error.message })))
        )
      )
    )
  );

  createEvent$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CalendarActions.createEvent),
      mergeMap(({ event }) =>
        this.eventService.createEvent(event).pipe(
          map(created => CalendarActions.createEventSuccess({ event: created })),
          catchError(error => of(CalendarActions.createEventFailure({ error: error.message })))
        )
      )
    )
  );

  updateEvent$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CalendarActions.updateEvent),
      mergeMap(({ event }) =>
        this.eventService.updateEvent(event).pipe(
          map(updated => CalendarActions.updateEventSuccess({ event: updated })),
          catchError(error => of(CalendarActions.updateEventFailure({ error: error.message })))
        )
      )
    )
  );

  deleteEvent$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CalendarActions.deleteEvent),
      mergeMap(({ id }) =>
        this.eventService.deleteEvent(id).pipe(
          map(() => CalendarActions.deleteEventSuccess({ id })),
          catchError(error => of(CalendarActions.deleteEventFailure({ error: error.message })))
        )
      )
    )
  );
}