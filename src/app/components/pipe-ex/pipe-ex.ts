import {
  DatePipe,
  JsonPipe,
  LowerCasePipe,
  SlicePipe,
  TitleCasePipe,
  UpperCasePipe,
} from '@angular/common';
import { Component } from '@angular/core';
import { NaPipe } from '../../pipes/na-pipe';
import { MyPipePipe } from '../../pipes/my-pipe-pipe';

@Component({
  selector: 'app-pipe-ex',
  imports: [
    UpperCasePipe,
    LowerCasePipe,
    TitleCasePipe,
    DatePipe,
    SlicePipe,
    JsonPipe,
    NaPipe,
    MyPipePipe,
  ],
  templateUrl: './pipe-ex.html',
  styleUrl: './pipe-ex.css',
})
export class PipeEx {
  courseName = 'Angular Practice';

  courseDuration = 'Duration is 3 Months';

  currentDate = new Date();

  rollNoList = [101, 102, 103, 104, 105];

  studentObj: any = {
    name: 'John Doe',
    mobile: '123-456-7890',
    address: {
      city: 'New York',
      state: '',
      loc: '',
    },
  };
}
