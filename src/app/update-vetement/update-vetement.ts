import { Component, OnInit } from '@angular/core';
import { VetementService } from '../service/vetement';
import { ActivatedRoute, Router } from '@angular/router';
import { Vetement } from '../model/vetement.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Collection } from '../model/collection.model';

@Component({
  selector: 'app-update-vetement',
  imports: [FormsModule, CommonModule],
  templateUrl: './update-vetement.html',
  styles: ``
})
export class Updatevetement implements OnInit {
  currentvetement: Vetement = new Vetement();
  collections: Collection[] = [];
  updatedColId: number = 0;
  vetementId!: number;

  constructor(
    private vetementService: VetementService,
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.vetementId = +this.activatedRoute.snapshot.params['id'];
    console.log('ID du vêtement à modifier:', this.vetementId);

    this.loadCollections();
    this.loadVetement();
  }

  loadCollections() {
    this.vetementService.listeCollection().subscribe({
      next: (cols) => {
        this.collections = cols._embedded?.collections || [];
        console.log('Collections chargées:', this.collections);
      },
      error: (err) => {
        console.error('Erreur chargement collections:', err);
      }
    });
  }

  loadVetement() {
    this.vetementService.consultervetement(this.vetementId).subscribe({
      next: (vet) => {
        console.log('Vêtement reçu:', vet);
        
        // Assurez-vous que toutes les propriétés sont copiées
        this.currentvetement = {
          idVetement: vet.idVetement,
          nomVetement: vet.nomVetement,
          prixVetement: vet.prixVetement,
          email: vet.email,
          dateCreation: vet.dateCreation,
          collection: vet.collection
        };
        
        this.updatedColId = vet.collection?.idCol || 0;
        console.log('Vêtement après assignation:', this.currentvetement);
        console.log('Collection ID sélectionnée:', this.updatedColId);
      },
      error: (err) => {
        console.error('Erreur chargement vêtement:', err);
        alert('Erreur lors du chargement du vêtement');
      }
    });
  }

  updatevetement() {
    console.log('Données avant envoi:', this.currentvetement);
    console.log('ID du vêtement:', this.currentvetement.idVetement);

    // S'assurer que l'ID est présent
    if (!this.currentvetement.idVetement) {
      this.currentvetement.idVetement = this.vetementId;
    }

    // Mettre à jour la collection
    const selectedCollection = this.collections.find(col => col.idCol == this.updatedColId);
    if (selectedCollection) {
      this.currentvetement.collection = selectedCollection;
    }

    this.vetementService.updatevetement(this.currentvetement).subscribe({
      next: (updatedVet) => {
        console.log('Vêtement mis à jour avec succès:', updatedVet);
        this.router.navigate(['vetements']);
      },
      error: (err) => {
        console.error('Erreur lors de la mise à jour:', err);
        alert('Erreur lors de la mise à jour: ' + err.message);
      }
    });
  }
}