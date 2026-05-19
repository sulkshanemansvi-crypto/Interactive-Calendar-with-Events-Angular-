export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  date: string;        // YYYY-MM-DD
  startTime?: string;  // HH:MM
  endTime?: string;    // HH:MM
  color: string;
  allDay?: boolean;
}
