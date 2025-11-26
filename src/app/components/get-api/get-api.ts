import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';

@Component({
  selector: 'app-get-api',
  imports: [JsonPipe],
  templateUrl: './get-api.html',
  styleUrl: './get-api.css',
})
export class GetAPI implements OnInit {
  http = inject(HttpClient);
  userList: any[] = [];
  todoList: any[] = [];
  bookingUsers: any[] = [];

  ngOnInit() {
    this.getUsers();
    this.getTodoItems();
    this.getAllBusBookingUsers();
  }

  getUsers() {
    this.http.get('https://jsonplaceholder.typicode.com/users').subscribe((data: any) => {
      this.userList = data;
    });
  }

  getTodoItems() {
    this.http.get('https://jsonplaceholder.typicode.com/todos').subscribe((data: any) => {
      this.todoList = data;
    });
  }

  getAllBusBookingUsers() {
    debugger;
    this.http
      .get('https://api.freeprojectapi.com/api/BusBooking/GetAllUsers')
      .subscribe((result: any) => {
        this.bookingUsers = result.data;
      });
  }

  postInsertUser() {
    this.http
      .post('https://api.freeprojectapi.com/api/GoalTracker/register', {
        name: 'John Doe',
        email: '  ',
      })
      .subscribe((result: any) => {});
  }
}
