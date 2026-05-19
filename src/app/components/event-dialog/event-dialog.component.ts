import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { CalendarEvent } from '../../models/event.model';

export interface DialogData {
  event?: CalendarEvent;
  date?: string;
  mode: 'create' | 'edit';
}

@Component({
  selector: 'app-event-dialog',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatDialogModule,
    MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatCheckboxModule,
  ],
  templateUrl: './event-dialog.component.html',
})
export class EventDialogComponent implements OnInit {
  form!: FormGroup;
  colors = ['#3f51b5','#e91e63','#4caf50','#ff9800','#9c27b0','#f44336','#00bcd4','#795548'];

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<EventDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData
  ) {}

  ngOnInit() {
    const ev = this.data.event;
    this.form = this.fb.group({
      title: [ev?.title || '', [Validators.required, Validators.minLength(2)]],
      description: [ev?.description || ''],
      date: [ev?.date || this.data.date || '', Validators.required],
      startTime: [ev?.startTime || '09:00'],
      endTime: [ev?.endTime || '10:00'],
      color: [ev?.color || '#3f51b5'],
      allDay: [ev?.allDay || false],
    });
  }

  get titleError() {
    const c = this.form.get('title');
    if (c?.hasError('required')) return 'Title is required';
    if (c?.hasError('minlength')) return 'Minimum 2 characters';
    return '';
  }

  selectColor(color: string) { this.form.patchValue({ color }); }

  onSubmit() {
    if (this.form.valid) {
      const value = this.form.value;
      if (value.allDay) { value.startTime = ''; value.endTime = ''; }
      this.dialogRef.close({ action: this.data.mode, data: { ...this.data.event, ...value } });
    }
  }

  onDelete() { this.dialogRef.close({ action: 'delete', data: this.data.event }); }
  onCancel() { this.dialogRef.close(); }
}
