import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  http: HttpClient = inject(HttpClient);
  api: string = environment.api;
  username = new BehaviorSubject<string|null>(localStorage.getItem('name'));

  constructor() {
    this.http.get(`${this.api}/sanctum/csrf-cookie`, {withCredentials: true}).subscribe();
  }

  signup(data: any): Observable<any> {
    return this.http.post(`${this.api}/signup`, data, {withCredentials: true});
  }

  login(data: any): Observable<any> {
    return this.http.post(`${this.api}/login`, data, {withCredentials: true});
  }

  logout(): Observable<any> {
    return this.http.get(`${this.api}/logout`, {withCredentials: true});
  }
}
