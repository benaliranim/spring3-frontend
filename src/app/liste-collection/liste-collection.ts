import { Component, OnInit } from '@angular/core';
import { Collection } from '../model/collection.model';
import { VetementService } from '../service/vetement';
import { CommonModule } from '@angular/common';
import { UpdateCollectionComponent } from '../update-collection/update-collection';

@Component({
  selector: 'app-liste-collection',
  standalone: true,
  imports: [CommonModule, UpdateCollectionComponent],
  templateUrl: './liste-collection.html',
  styles: ``
})
export class ListeCollectionsComponent implements OnInit {
  collections: Collection[] = []; // ✅ INITIALISER AVEC UN TABLEAU VIDE
  updatedCol: Collection = {"idCol": 0, "nomCol": "", "descriptionCol": ""};
  ajout: boolean = true;
  errorMessage: string = '';

  constructor(private vetementService: VetementService) { }

  ngOnInit(): void {
    this.chargerCollections();
  }

  collectionUpdated(col: Collection) {
    if (this.ajout) {
      // Mode ajout - on attend la sauvegarde
      return;
    } else {
      // ✅ Mode modification - mise à jour immédiate dans le tableau
      const index = this.collections.findIndex(c => c.idCol === col.idCol);
      if (index !== -1) {
        this.collections[index] = { ...col };
      }
    }
  }

  saveCollection(col: Collection) {
    if (this.ajout) {
      // AJOUT
      this.vetementService.ajouterCollection(col).subscribe({
        next: () => {
          this.chargerCollections();
          this.reinitialiserFormulaire();
        },
        error: (err) => {
          this.errorMessage = 'Erreur lors de l\'ajout: ' + err.message;
        }
      });
    } else {
      // MODIFICATION
      this.vetementService.updateCollection(col).subscribe({
        next: () => {
          this.chargerCollections();
          this.reinitialiserFormulaire();
        },
        error: (err) => {
          this.errorMessage = 'Erreur lors de la modification: ' + err.message;
          this.chargerCollections();
        }
      });
    }
  }

  chargerCollections() {
    this.vetementService.listeCollection().subscribe({
      next: (cols) => {
        this.collections = cols._embedded?.collections || []; // ✅ GARANTIR QUE CE SOIT TOUJOURS UN TABLEAU
      },
      error: (err) => {
        this.collections = []; // ✅ EN CAS D'ERREUR, INITIALISER AVEC TABLEAU VIDE
      }
    });
  }

  updateCol(col: Collection) {
    this.updatedCol = {...col};
    this.ajout = false;  
  }

  reinitialiserFormulaire() {
    this.updatedCol = { idCol: 0, nomCol: '', descriptionCol: '' };
    this.ajout = true;
    this.errorMessage = '';
  }
}