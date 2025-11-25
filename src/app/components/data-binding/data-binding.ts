import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {
  courseName: string = 'Angular Fundamentals';
  productPrice: number = 199.99;

  maxLength: number = 5;

  minChar: number = 3;

  inputType: string = 'checkbox';

  myClassName: string = 'myColor';

  constructor() {}

  showMessage() {
    alert('Using Databinding');
  }

  changeCourseName() {
    this.courseName = 'Updated Angular Fundamentals';
  }

  changeValue(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.productPrice = parseFloat(inputElement.value);
  }
}
