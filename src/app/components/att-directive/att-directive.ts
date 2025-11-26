import {
  DatePipe,
  JsonPipe,
  LowerCasePipe,
  NgClass,
  NgStyle,
  SlicePipe,
  TitleCasePipe,
  UpperCasePipe,
} from '@angular/common';
import {
  AfterContentChecked,
  AfterContentInit,
  AfterViewChecked,
  AfterViewInit,
  Component,
  OnDestroy,
  OnInit,
  signal,
} from '@angular/core';
import { count } from 'rxjs';

@Component({
  selector: 'app-att-directive',
  imports: [
    NgClass,
    NgStyle,
    UpperCasePipe,
    LowerCasePipe,
    TitleCasePipe,
    SlicePipe,
    JsonPipe,
    DatePipe,
  ],
  templateUrl: './att-directive.html',
  styleUrl: './att-directive.css',
})
export class AttDirective
  implements
    OnInit,
    AfterContentInit,
    AfterContentChecked,
    AfterViewInit,
    AfterViewChecked,
    OnDestroy
{
  div1ClassName = signal<string>('');
  isDiv2Green: boolean = false;

  firstName: string = 'John';
  courseName: string = 'Angular tutorial';

  rollNoList = [101, 102, 103, 104, 105];

  currentDate: Date = new Date();

  studentObj: any = {
    name: 'Peter',
    city: 'NY',
    country: 'USA',
  };

  constructor() {
    console.log('constructor');
  }

  ngOnInit(): void {
    //console.log('ngOnInit');
    //use for
    // to trigger api calls
    //to subscribe
  }

  ngAfterContentInit(): void {
    //console.log('ngAfterContentInit');
  }

  ngAfterContentChecked(): void {
    //console.log('ngAfterContentChecked');
  }

  ngAfterViewChecked(): void {
    //console.log('ngAfterViewChecked');
  }

  ngAfterViewInit(): void {
    //console.log('ngAfterViewInit');
    //use for
    // to deal with view child
    //suscribe
  }

  ngOnDestroy(): void {
    //console.log('ngOnDestroy');
    //use for
    //umsubscribe
    //restrict use from navigating
  }

  setBgClass(className: string) {
    this.div1ClassName.set(className);
  }

  toggleDiv2Color() {
    this.isDiv2Green = !this.isDiv2Green;
  }
}
