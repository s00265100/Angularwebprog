import {computed,inject,Injectable,signal} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RegisterUserDuo,User } from '../../features/models/user.model';

@Injectable({
    providedIn:'root',
})
export class AuthCustomService {

    private readonly apiUrl="hhtp://localhost:3006/api/v1/register";
  

    private http =inject(HttpClient);

    addUser(user: RegisterUserDuo):Observable<User>{
        return this.http.post<User>(this.apiUrl,user);
    }

}
