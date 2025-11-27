import { Injectable } from '@angular/core';
import { User } from '../model/User.model';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { JwtHelperService } from '@auth0/angular-jwt';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  apiURL: string = 'http://localhost:8081/users';
  token!: string;
  private helper = new JwtHelperService();
  public loggedUser!: string;
  public isloggedIn: boolean = false;
  public roles!: string[];
  
  // Ajoutez ce BehaviorSubject pour notifier les changements
  private authStatus = new BehaviorSubject<boolean>(false);
  public authStatus$ = this.authStatus.asObservable();

  constructor(private router: Router, private http: HttpClient) {}

  login(user: User) {
    return this.http.post<User>(this.apiURL + '/login', user, { observe: 'response' });
  }

  saveToken(jwt: string) {
    localStorage.setItem('jwt', jwt);
    this.token = jwt;
    this.isloggedIn = true;
    this.decodeJWT();
    this.authStatus.next(true); // Notifier le changement
  }

  decodeJWT() {
    if (this.token == undefined) return;
    const decodedToken = this.helper.decodeToken(this.token);
    this.roles = decodedToken.roles;
    this.loggedUser = decodedToken.sub;
  }

  loadToken() {
    this.token = localStorage.getItem('jwt')!;
    this.decodeJWT();
    if (this.token) {
      this.authStatus.next(true); // Notifier au chargement
    }
  }

  getToken(): string {
    return this.token;
  }

  isTokenExpired(): boolean {
    return this.helper.isTokenExpired(this.token);
  }

  logout() {
    this.loggedUser = undefined!;
    this.roles = undefined!;
    this.token = undefined!;
    this.isloggedIn = false;
    localStorage.removeItem('jwt');
    this.authStatus.next(false); // Notifier le changement
    this.router.navigate(['/login']);
  }

  isAdmin(): boolean {
    if (!this.roles) {
      this.loadToken(); // Recharger le token si roles est undefined
      return false;
    }
    return this.roles.indexOf('ADMIN') >= 0;
  }

  setLoggedUserFromLocalStorage(login: string) {
    this.loggedUser = login;
    this.isloggedIn = true;
  }
  
  // Méthode pour rafraîchir manuellement
  refreshAuth() {
    this.loadToken();
  }
}