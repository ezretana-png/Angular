import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-user',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-user.html',
  styleUrl: './reactive-user.css',
})
export class ReactiveUser implements OnInit {
  userList = signal<any[]>([]);

  http = inject(HttpClient);

  userForm: FormGroup = new FormGroup({
    userId: new FormControl(0),
    emailId: new FormControl('', [Validators.required, Validators.minLength(5), Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(4)]),
    fullName: new FormControl(''),
    mobileNo: new FormControl(''),
  });
  constructor() {
    this.getUsers();
  }

  ngOnInit(): void {
    this.getUsers();
  }

  getUsers() {
    this.http
      .get('https://api.freeprojectapi.com/api/GoalTracker/getAllUsers')
      .subscribe((data: any) => {
        this.userList.set(data);
      });
  }

  onSaveUser() {
    const formValue = this.userForm.value;
    this.http.post('https://api.freeprojectapi.com/api/GoalTracker/register', formValue).subscribe({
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

  // onEdit(item: any) {
  //   this.userObj = item;
  // }

  // onUpdateUser() {
  //   this.userObj.createdDate = new Date();
  //   this.userObj.projecName = 'GoalTracker';

  //   this.http
  //     .put(
  //       'https://api.freeprojectapi.com/api/GoalTracker/updateUser?id=' + this.userObj.userId,
  //       this.userObj
  //     )
  //     .subscribe({
  //       next: (result) => {
  //         //debugger;
  //         alert('User updated successfully');
  //         this.getUsers();
  //       },
  //       error: (error) => {
  //         //debugger;
  //         alert('Error ' + error.error);
  //       },
  //     });
  // }

  // onReset() {
  //   this.userObj = {
  //     userId: 0,
  //     emailId: '',
  //     password: '',
  //     fullName: '',
  //     mobileNo: '',
  //   };
  // }

  // onDelete(userId: number) {
  //   const isDelete = confirm('Are you sure to delete this user ?');
  //   if (isDelete) {
  //     this.http
  //       .delete('https://api.freeprojectapi.com/api/GoalTracker/deleteUserById?Id=' + userId)
  //       .subscribe({
  //         next: () => {
  //           //debugger;
  //           alert('User deleted successfully');
  //           this.getUsers();
  //         },
  //         error: (error) => {
  //           //debugger;
  //           alert('Error ' + error.error);
  //         },
  //       });
  //   }
  // }
}
