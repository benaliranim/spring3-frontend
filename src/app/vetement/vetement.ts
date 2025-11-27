import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Vetement } from '../model/vetement.model';
import { VetementService } from '../service/vetement';
import { RouterLink } from '@angular/router';
import { Auth } from '../service/auth';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-vetement',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './vetement.html',
  styles: ``
})
export class VetementComponent implements OnInit, OnDestroy {
  vetements: Vetement[] = [];
  isAdmin: boolean = false;
  private authSubscription!: Subscription;

  constructor(
    private vetementService: VetementService,
    public authService: Auth
  ) {}

  ngOnInit(): void {
    this.loadVetements();
    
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

  loadVetements() {
    this.vetementService.listevetements().subscribe({
      next: (vets) => {
        console.log('Vêtements chargés:', vets);
        this.vetements = vets;
      },
      error: (err) => {
        console.error('Erreur chargement vêtements:', err);
      }
    });
  }

  checkAdminStatus() {
    this.isAdmin = this.authService.isAdmin();
    console.log('Statut admin mis à jour:', this.isAdmin);
    console.log('Roles:', this.authService.roles);
    console.log('isLoggedIn:', this.authService.isloggedIn);
  }

  supprimerVetement(vetement: Vetement): void {
    if (!confirm(`Êtes-vous sûr de vouloir supprimer "${vetement.nomVetement}" ?`)) {
      return;
    }
    this.vetementService.supprimervetement(vetement.idVetement).subscribe({
      next: () => {
        this.vetements = this.vetements.filter(v => v.idVetement !== vetement.idVetement);
      },
      error: (err) => {
        console.error('Erreur lors de la suppression:', err);
      }
    });
  }
}
