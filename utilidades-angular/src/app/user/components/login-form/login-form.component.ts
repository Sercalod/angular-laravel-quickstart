import { Component, inject, Input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../user.service';

@Component({
  selector: 'app-login-form',
  imports: [ReactiveFormsModule],
  templateUrl: './login-form.component.html',
  //styleUrls: ['./login-form.component.scss', '../../../shared/components/form-base/form-base.component.scss'],
})
export class LoginFormComponent {
  userService: UserService = inject(UserService);
  router = inject(Router);
  @Input() title: string|null = null;
  form: FormGroup = new FormGroup({
    name: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required])
  });

  onSubmit() {
    this.userService.login(this.form.value).subscribe({
      next: (res) => {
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
