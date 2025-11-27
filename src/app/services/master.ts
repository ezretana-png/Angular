import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Master {
  constructor(private http: HttpClient) {}

  appName: string = 'Angular App';

  onLogin: Subject<boolean> = new Subject<boolean>();

  getSum(num1: number, num2: number) {
    const result = num1 + num2;
    return result;
  }

  getUsers() {
    const result = this.http.get('https://api.freeprojectapi.com/api/GoalTracker/getAllUsers');
    // .subscribe((data: any) => {
    //   // result = data;
    // });

    return result;
  }
}
