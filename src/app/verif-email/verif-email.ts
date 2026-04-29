import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { User } from '../model/user.model';
import { Auth } from '../service/auth';

@Component({
  selector: 'app-verif-email',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './verif-email.html',
})
export class VerifEmailComponent implements OnInit {
  code: string = '';
  user: User = new User();
  err = '';

  constructor(private authService: Auth, private router: Router) {}

  ngOnInit(): void {
    this.user = this.authService.getRegistredUser();
  }

  onValidateEmail() {
    this.authService.validateEmail(this.code).subscribe({
      next: () => {
        alert('Login successful');
        this.authService.login(this.user).subscribe({
          next: (data) => {
            const jwToken = data.headers.get('Authorization')!;
            this.authService.saveToken(jwToken);
            this.router.navigate(['/']);
          },
          error: (err: any) => {
            console.log(err);
          },
        });
      },
      error: (err: any) => {
        if (err?.error?.errorCode == 'INVALID_TOKEN') {
          this.err = 'Code invalide!';
        } else if (err?.error?.errorCode == 'EXPIRED_TOKEN') {
          this.err = 'Code a expire!';
        } else if (err?.status == 400) {
          this.err = err?.error?.message ?? 'Erreur de verification';
        }
      },
    });
  }
}
