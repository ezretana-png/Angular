import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Master } from '../../services/master';
// import { Services } from '../../services/services';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginObj: any = {
    userName: '',
    password: '',
  };

  router = inject(Router);
  masterService = inject(Master);

  onLogin() {
    debugger;
    if (this.loginObj.userName === 'Admin' && this.loginObj.password === '12345') {
      localStorage.setItem('angular20User', 'Admin');
      this.router.navigateByUrl('/admin');

      this.masterService.onLogin.next(true);
    } else {
      alert('Credenciales incorrectas');
    }
  }

  onLogOut() {}
}
