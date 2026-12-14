import { Component, computed, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { authGuard } from './core/auth/auth-guard';
import { AuthService } from './core/auth/auth-servce';
import { QuiltButton } from '@justwzhang/quilt-ui';   // not 'quilt-ui'
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, QuiltButton],
  template: `
  <div class="flex flex-row gap-5">
    <button (click)="login()">login</button>
    <button (click)="logout()">Logout</button>
    <button (click)="test()">Test</button>
    <q-button severity="primary" (click)="testClick()">test</q-button>
    <q-button severity="secondary" (click)="testClick()">Test</q-button>
    <q-button severity="success" (click)="testClick()">Submit</q-button>
    <q-button severity="info" (click)="testClick()">Test</q-button>
    <q-button severity="warning" (click)="testClick()">Test</q-button>
    <q-button severity="help" (click)="testClick()">Test</q-button>
    <q-button severity="danger" (click)="testClick()">Test</q-button>
    <q-button severity="contrast" (click)="testClick()">Test</q-button>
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

  testClick(){
    console.log("test")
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