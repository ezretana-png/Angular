import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-signal-ex',
  imports: [],
  templateUrl: './signal-ex.html',
  styleUrl: './signal-ex.css',
})
export class SignalEx {
  firstName: string = 'John';
  productName = 'Moto';

  courseName = signal<string>('Angular');

  courseDuration = signal('15 videos');

  courseDetails = computed(() => this.courseName() + ' ' + this.courseDuration());

  constructor() {
    this.firstName = 'Doe';
    this.courseName.set('React');
  }
}
