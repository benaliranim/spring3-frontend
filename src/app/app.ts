import { Component, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Auth } from './service/auth';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title="Meuble";
  constructor (public authService: Auth, private router: Router) {}
  ngOnInit () {
    this.authService.loadToken();
    if (!this.authService.isloggedIn)
      this.router.navigate(['/app-login']);
    }
    
  onLogout(){
    this.authService.logout();
  }
}
