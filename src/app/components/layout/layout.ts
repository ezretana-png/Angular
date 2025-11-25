import { Component, inject } from '@angular/core';
import { Services } from '../../services/services';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  loggedUserName: string = '';
  router = inject(Router);

  constructor(private masterService: Services) {
    this.readLoggedData();
    this.masterService.onLogin.subscribe((res) => {
      this.readLoggedData();
    });
  }

  readLoggedData() {
    const loggedData = localStorage.getItem('angular20User');
    if (loggedData) {
      this.loggedUserName = loggedData;
    }
  }

  onLogOut() {
    localStorage.removeItem('angular20User');
    this.loggedUserName = '';
    this.router.navigateByUrl('/login');
  }
}
