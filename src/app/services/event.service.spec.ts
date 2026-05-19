import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { EventService } from './event.service';
import { CalendarEvent } from '../models/event.model';

describe('EventService', () => {
  let service: EventService;
  let http: HttpTestingController;
  const API = 'http://localhost:3000/events';

  const mockEvent: CalendarEvent = {
    id: '1', title: 'Test Event', date: '2025-05-19',
    startTime: '10:00', endTime: '11:00', color: '#3f51b5',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [EventService],
    });
    service = TestBed.inject(EventService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('should be created', () => expect(service).toBeTruthy());

  it('getEvents() should return array', () => {
    service.getEvents().subscribe(events => {
      expect(events.length).toBe(1);
      expect(events[0].title).toBe('Test Event');
    });
    http.expectOne(API).flush([mockEvent]);
  });

  it('createEvent() should POST', () => {
    const { id, ...newEvent } = mockEvent;
    service.createEvent(newEvent).subscribe(e => expect(e.title).toBe('Test Event'));
    const req = http.expectOne(API);
    expect(req.request.method).toBe('POST');
    req.flush(mockEvent);
  });

  it('updateEvent() should PUT', () => {
    service.updateEvent(mockEvent).subscribe(e => expect(e.id).toBe('1'));
    const req = http.expectOne(`${API}/1`);
    expect(req.request.method).toBe('PUT');
    req.flush(mockEvent);
  });

  it('deleteEvent() should DELETE', () => {
    service.deleteEvent('1').subscribe();
    const req = http.expectOne(`${API}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush({});
  });
});
