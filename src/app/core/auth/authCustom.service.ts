import { inject, Injectable,computed,signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable,map,tap } from 'rxjs';
import { RegisterUserDto, User,LoginUserDto } from '../models/user.model';
import { Router } from '@angular/router';

interface AuthResponse{
  token:string;
  user:User;
}
@Injectable({
  providedIn: 'root',
})
export class AuthCustomService {

  private readonly apiUrl = 'http://localhost:3000/api/v1/auth/register';

  private http = inject(HttpClient);
  private router=inject(Router);

  private readonly _token=signal<string|null>(null);
  private readonly _currentUser=signal<User|null>(null);

  readonly currentUser=this._currentUser.asReadonly();
  readonly isAuthenticated =computed(()=> this._token()!==null);
  private expiryTimer?: ReturnType<typeof setTimeout>;
  get token():string |null{
    return this._token();
  }

  addUser(user: RegisterUserDto): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }
  
}