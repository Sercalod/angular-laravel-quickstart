import { Component, inject, Input } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { UserService } from '../../user.service';

@Component({
  selector: 'app-signup-form',
  imports: [ReactiveFormsModule],
  templateUrl: './signup-form.component.html',
  styleUrl: './signup-form.component.scss'
})
export class SignupFormComponent {
  @Input() title: string|null = null;
  userService: UserService = inject(UserService);

  form: FormGroup = new FormGroup({
    name: new FormControl(''),
    email: new FormControl(''),
    password: new FormControl('')
  });

  onSubmit() {
    this.userService.signup(this.form.value).subscribe({
      next: (res) => {
        this.userService.username.next(res.name);
        localStorage.setItem('name', res.name);
      },
      error: (err) => {
        console.table(err);
      }
    });
  }
}
