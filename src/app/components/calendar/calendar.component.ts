import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CalendarEvent } from '../../models/event.model';
import * as CalendarActions from '../../store/calendar.actions';
import * as CalendarSelectors from '../../store/calendar.selectors';
import { EventDialogComponent } from '../event-dialog/event-dialog.component';

interface DayCell { date: Date; dateStr: string; isCurrentMonth: boolean; isToday: boolean; events: CalendarEvent[]; }

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [
    CommonModule, MatToolbarModule, MatButtonModule, MatIconModule,
    MatButtonToggleModule, MatTooltipModule, MatProgressSpinnerModule, MatDialogModule,
  ],
  templateUrl: './calendar.component.html',
})
export class CalendarComponent implements OnInit {
  currentDate$: Observable<Date>;
  view$: Observable<'month'|'week'|'day'>;
  events$: Observable<CalendarEvent[]>;
  loading$: Observable<boolean>;

  today = new Date();
  DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  HOURS = Array.from({length:24},(_,i)=>`${String(i).padStart(2,'0')}:00`);

  constructor(private store: Store, private dialog: MatDialog) {
    this.currentDate$ = this.store.select(CalendarSelectors.selectCurrentDate);
    this.view$ = this.store.select(CalendarSelectors.selectView);
    this.events$ = this.store.select(CalendarSelectors.selectAllEvents);
    this.loading$ = this.store.select(CalendarSelectors.selectLoading);
  }

  ngOnInit() { this.store.dispatch(CalendarActions.loadEvents()); }

  setView(view: 'month'|'week'|'day') { this.store.dispatch(CalendarActions.setView({view})); }

  navigate(dir: -1|1, view: string, date: Date) {
    const d = new Date(date);
    if (view==='month') d.setMonth(d.getMonth()+dir);
    else if (view==='week') d.setDate(d.getDate()+dir*7);
    else d.setDate(d.getDate()+dir);
    this.store.dispatch(CalendarActions.setCurrentDate({date:d}));
  }

  goToday() { this.store.dispatch(CalendarActions.setCurrentDate({date:new Date()})); }

  getMonthLabel(d:Date){return d.toLocaleDateString('en-US',{month:'long',year:'numeric'});}
  getWeekLabel(date:Date){
    const s=this.getWeekStart(date),e=new Date(s);e.setDate(e.getDate()+6);
    return `${s.toLocaleDateString('en-US',{month:'short',day:'numeric'})} – ${e.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}`;
  }
  getDayLabel(d:Date){return d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});}

  buildMonthGrid(date:Date, events:CalendarEvent[]): DayCell[] {
    const yr=date.getFullYear(),mo=date.getMonth();
    const firstDay=new Date(yr,mo,1).getDay();
    const daysInMonth=new Date(yr,mo+1,0).getDate();
    const cells:DayCell[]=[];
    const prevDays=new Date(yr,mo,0).getDate();
    for(let i=firstDay-1;i>=0;i--) cells.push(this.buildCell(new Date(yr,mo-1,prevDays-i),false,events));
    for(let d=1;d<=daysInMonth;d++) cells.push(this.buildCell(new Date(yr,mo,d),true,events));
    const rem=42-cells.length;
    for(let d=1;d<=rem;d++) cells.push(this.buildCell(new Date(yr,mo+1,d),false,events));
    return cells;
  }

  buildCell(date:Date,isCurrentMonth:boolean,events:CalendarEvent[]): DayCell {
    const dateStr=this.toDateStr(date);
    return {date,dateStr,isCurrentMonth,isToday:dateStr===this.toDateStr(this.today),events:events.filter(e=>e.date===dateStr)};
  }

  getWeekDays(date:Date): Date[] {
    const s=this.getWeekStart(date);
    return Array.from({length:7},(_,i)=>{const d=new Date(s);d.setDate(d.getDate()+i);return d;});
  }

  getWeekStart(date:Date): Date {
    const d=new Date(date);d.setDate(d.getDate()-d.getDay());d.setHours(0,0,0,0);return d;
  }

  getEventsForDateHour(events:CalendarEvent[],date:Date,hour:string): CalendarEvent[] {
    const ds=this.toDateStr(date);
    const h=hour.split(':')[0];
    return events.filter(e=>e.date===ds && e.startTime?.startsWith(h));
  }

  toDateStr(d:Date): string {
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  }

  openCreateDialog(dateStr?: string) {
    const ref = this.dialog.open(EventDialogComponent,{
      width:'480px', data:{mode:'create',date:dateStr||this.toDateStr(new Date())}
    });
    ref.afterClosed().subscribe(r=>{
      if(r?.action==='create') this.store.dispatch(CalendarActions.createEvent({event:r.data}));
    });
  }

  openEditDialog(event:CalendarEvent, e:Event) {
    e.stopPropagation();
    const ref=this.dialog.open(EventDialogComponent,{
      width:'480px',data:{mode:'edit',event}
    });
    ref.afterClosed().subscribe(r=>{
      if(r?.action==='edit') this.store.dispatch(CalendarActions.updateEvent({event:r.data}));
      else if(r?.action==='delete') this.store.dispatch(CalendarActions.deleteEvent({id:r.data.id}));
    });
  }

  trackByDate(i:number,c:DayCell){return c.dateStr;}
  trackById(i:number,e:CalendarEvent){return e.id;}
}
