import { Component, inject } from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { UserService } from '../../user.service';
import { Router } from '@angular/router';
import { LoginFormComponent } from '../../components/login-form/login-form.component';

@Component({
  selector: 'app-login-page.component',
  imports: [ReactiveFormsModule, LoginFormComponent],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})
export class LoginPageComponent {
  userService: UserService = inject(UserService);
  router = inject(Router);
  form: FormGroup = new FormGroup({
    name: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required])
  });

  onSubmit() {
    this.userService.login(this.form.value).subscribe({
      next:  (res) => {
        this.userService.username.next(res.name);
        localStorage.setItem('name', res.name);
        this.router.navigateByUrl('');
      },
      error(err) {
        console.table(err);
      },
    });
  }
}
