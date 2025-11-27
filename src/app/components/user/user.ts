import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Master } from '../../services/master';

@Component({
  selector: 'app-user',
  imports: [FormsModule],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User implements OnInit {
  userList: any[] = [];
  userObj: any = {
    userId: 0,
    emailId: '',
    password: '',
    fullName: '',
    mobileNo: '',
  };
  http = inject(HttpClient);
  masterService = inject(Master);

  ngOnInit(): void {
    this.getUsers();

    const result = this.masterService.getSum(11, 23);
  }

  getUsers() {
    // this.http
    //   .get('https://api.freeprojectapi.com/api/GoalTracker/getAllUsers')
    //   .subscribe((data: any) => {
    //     this.userList = data;
    //   });
    this.masterService.getUsers().subscribe({
      next: (data: any) => {
        debugger;
        this.userList = data;
      },
      error: (error) => {
        alert('error ' + error.error);
      },
    });
  }

  onSaveUser() {
    this.http
      .post('https://api.freeprojectapi.com/api/GoalTracker/register', this.userObj)
      .subscribe({
        next: (result) => {
          debugger;
          alert('User saved successfully');
          this.getUsers();
        },
        error: (error) => {
          debugger;
          alert('Error ' + error.error);
        },
      });
  }

  onEdit(item: any) {
    this.userObj = item;
  }

  onUpdateUser() {
    this.userObj.createdDate = new Date();
    this.userObj.projecName = 'GoalTracker';

    this.http
      .put(
        'https://api.freeprojectapi.com/api/GoalTracker/updateUser?id=' + this.userObj.userId,
        this.userObj
      )
      .subscribe({
        next: (result) => {
          //debugger;
          alert('User updated successfully');
          this.getUsers();
        },
        error: (error) => {
          //debugger;
          alert('Error ' + error.error);
        },
      });
  }

  onReset() {
    this.userObj = {
      userId: 0,
      emailId: '',
      password: '',
      fullName: '',
      mobileNo: '',
    };
  }

  onDelete(userId: number) {
    const isDelete = confirm('Are you sure to delete this user ?');
    if (isDelete) {
      this.http
        .delete('https://api.freeprojectapi.com/api/GoalTracker/deleteUserById?Id=' + userId)
        .subscribe({
          next: () => {
            //debugger;
            alert('User deleted successfully');
            this.getUsers();
          },
          error: (error) => {
            //debugger;
            alert('Error ' + error.error);
          },
        });
    }
  }
}
