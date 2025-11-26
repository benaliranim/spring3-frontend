import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Vetement } from '../model/vetement.model';
import { VetementService } from '../service/vetement';
import { RouterLink } from '@angular/router';
import { Auth } from '../service/auth';
@Component({
  selector: 'app-vetement',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './vetement.html',
  styles: ``
})
export class VetementComponent implements OnInit {
  vetements: Vetement[] = [];
  constructor(private vetementService : VetementService , public authService: Auth){
    
  }
 ngOnInit(): void{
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
 supprimerVetement(vetement : Vetement) : void{
  if (!confirm(`Êtes-vous sûr de vouloir supprimer "${vetement.nomVetement}" ?`)) {
    return;
  }
  this.vetementService.supprimervetement(vetement.idVetement).subscribe({
    next: () => {
      // Mettre à jour l'affichage après suppression
      this.vetements = this.vetements.filter(v => v.idVetement !== vetement.idVetement);
    },
    error: (err) => {
      console.error('Erreur lors de la suppression:', err);
    }
  });
 }
 
}
