import { Component, computed, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { authGuard } from './core/auth/auth-guard';
import { AuthService } from './core/auth/auth-servce';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
  <div class="flex flex-row gap-5">
    <button (click)="login()">login</button>
    <button (click)="logout()">Logout</button>
    <button (click)="test()">Test</button>
  <button>{{oidc.currentUserResource.value()}}</button>
    <router-outlet></router-outlet>
    </div>
  `,
})
export class App {
  readonly oidc = inject(AuthService);
  
  constructor() {
    // const isAuthenticated = this.oidc.getAccessToken();
    // console.log(isAuthenticated);
  }

  login() {
    console.log("login")
    this.oidc.login();
  }

  logout() {
    // this.oidc.logoff().subscribe((result) => console.log(result));
    this.oidc.logout();
  }
  test(){
    this.oidc.test();
  }
}