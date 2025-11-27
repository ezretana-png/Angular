import { Component, inject } from '@angular/core';

import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Master } from '../../services/master';

@Component({
  selector: 'app-layout',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  loggedUserName: string = '';
  router = inject(Router);

  constructor(private masterService: Master) {
    this.masterService.onLogin.subscribe((res) => {
      this.readLoggedData();
    });
  }

  readLoggedData() {
    const loggedData = localStorage.getItem('angular20User');

    if (loggedData != null) {
      this.loggedUserName = loggedData;
      //console.log(this.loggedUserName + '8888');
    }
    //console.log(this.loggedUserName);
    //console.log('-------');
  }
  onLogOut() {
    localStorage.removeItem('angular20User');
    this.readLoggedData();
    this.loggedUserName = '';
    this.router.navigateByUrl('/login');
  }
}
