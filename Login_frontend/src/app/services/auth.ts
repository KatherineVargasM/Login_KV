import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'https://localhost:7162/api/UsuariosApi/login';

  constructor(private http: HttpClient) { }

  login(credentials: any) {
    return this.http.post(this.apiUrl, credentials);
  }
}