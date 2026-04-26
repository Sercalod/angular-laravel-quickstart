import { Routes } from '@angular/router';
import { SignupPageComponent } from './user/pages/signup-page/signup-page.component';
import { LoginPageComponent } from './user/pages/login-page/login-page.component';
import { loginGuard } from './user/guards/login-guard';
export const routes: Routes = [
  {path: 'signup', component: SignupPageComponent, canActivate: [loginGuard]},
  {path: 'login', component: LoginPageComponent, canActivate: [loginGuard]}
];
