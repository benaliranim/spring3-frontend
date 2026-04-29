import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Meuble } from '../model/meuble.model';
import { MeubleService } from '../service/meuble';
import { RouterLink } from '@angular/router';
import { Auth } from '../service/auth';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-Meuble',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './Meuble.html',
  styles: ``
})
export class MeubleComponent implements OnInit, OnDestroy {
  Meubles: Meuble[] = [];
  isAdmin: boolean = false;
  private authSubscription!: Subscription;

  constructor(
    private MeubleService: MeubleService,
    public authService: Auth
  ) {}

  ngOnInit(): void {
    this.loadMeubles();
    
    // S'abonner aux changements d'authentification
    this.authSubscription = this.authService.authStatus$.subscribe(() => {
      this.checkAdminStatus();
    });
    
    // Vérifier immédiatement le statut
    this.checkAdminStatus();
  }

  ngOnDestroy(): void {
    if (this.authSubscription) {
      this.authSubscription.unsubscribe();
    }
  }

  loadMeubles() {
    this.MeubleService.listeMeubles().subscribe({
      next: (vets) => {
        console.log('Meubles chargés:', vets);
        this.Meubles = vets;
      },
      error: (err) => {
        console.error('Erreur chargement meubles:', err);
      }
    });
  }

  checkAdminStatus() {
    this.isAdmin = this.authService.isAdmin();
    console.log('Statut admin mis à jour:', this.isAdmin);
    console.log('Roles:', this.authService.roles);
    console.log('isLoggedIn:', this.authService.isloggedIn);
  }

  supprimerMeuble(Meuble: Meuble): void {
    if (!confirm(`Êtes-vous sûr de vouloir supprimer "${Meuble.nomMeuble}" ?`)) {
      return;
    }
    this.MeubleService.supprimerMeuble(Meuble.idMeuble).subscribe({
      next: () => {
        this.Meubles = this.Meubles.filter(v => v.idMeuble !== Meuble.idMeuble);
      },
      error: (err) => {
        console.error('Erreur lors de la suppression:', err);
      }
    });
  }
}
