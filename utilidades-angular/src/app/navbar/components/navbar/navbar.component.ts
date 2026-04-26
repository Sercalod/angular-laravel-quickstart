import { Component, inject, Input, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../../user/user.service';
import { AsyncPipe } from '@angular/common';
@Component({
  selector: 'app-navbar',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  userService = inject(UserService);
  name = this.userService.username.asObservable();
  router = inject(Router);
  logout() {
    this.userService.logout().subscribe({
      next: (res) => {
        localStorage.removeItem("name");
        this.userService.username.next(null);
        this.router.navigateByUrl("");
      }
    });
  }
}
