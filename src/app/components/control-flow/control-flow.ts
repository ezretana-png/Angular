import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-control-flow',
  imports: [FormsModule],
  templateUrl: './control-flow.html',
  styleUrl: './control-flow.css',
})
export class ControlFlow {
  isVisibleParagraph: boolean = true;

  startMonthName: string = 'feb';

  citList: string[] = ['New York', 'London', 'Paris', 'Berlin', 'Tokyo'];

  studentList: any[] = [
    { id: 1, name: 'John', age: 20, isActive: false },
    { id: 2, name: 'Alice', age: 22, isActive: false },
    { id: 3, name: 'Bob', age: 19, isActive: true },
    { id: 4, name: 'Eve', age: 21, isActive: false },
  ];

  ShowParagraph() {
    this.isVisibleParagraph = true;
  }

  hideParagraph() {
    this.isVisibleParagraph = false;
  }
}
