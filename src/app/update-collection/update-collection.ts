import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Collection } from '../model/collection.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update-collection',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-collection.html',
  styles: ``
})
export class UpdateCollectionComponent implements OnInit {

  @Input()
  collection: Collection = { idCol: 0, nomCol: '', descriptionCol: '' };

  @Output() 
  collectionUpdated = new EventEmitter<Collection>(); // Mise à jour temps réel

  @Output()
  collectionSaved = new EventEmitter<Collection>(); // Sauvegarde finale

  @Input()
  ajout!: boolean;

  @Input()
  errorMessage: string = '';

  private updateTimeout: any;

  // ✅ MISE À JOUR EN TEMPS RÉEL AVEC DÉLAI POUR ÉVITER TROP DE REQUÊTES
  onInputChange() {
    if (!this.ajout && this.collection.idCol !== 0) {
      // Clear previous timeout
      if (this.updateTimeout) {
        clearTimeout(this.updateTimeout);
      }
      
      // Emit after a short delay (500ms)
      this.updateTimeout = setTimeout(() => {
        this.collectionUpdated.emit({...this.collection});
      }, 500);
    }
  }

  ngOnInit(): void {
    console.log("ngOnInit du composant UpdateCollection ", this.collection);
  }

  // ✅ SAUVEGARDE FINALE
  saveCollection() {
    if (this.ajout) {
      // Pour l'ajout, ne pas envoyer l'ID
      const collectionToAdd = {
        nomCol: this.collection.nomCol,
        descriptionCol: this.collection.descriptionCol
      };
      this.collectionSaved.emit(collectionToAdd);
    } else {
      // Pour la modification, envoyer l'ID existant
      this.collectionSaved.emit(this.collection);
    }
  }

  // ✅ Annuler la modification
  cancelUpdate() {
    this.collectionSaved.emit({ idCol: 0, nomCol: '', descriptionCol: '' });
  }

  // ✅ Effacer l'erreur
  clearError() {
    this.errorMessage = '';
  }

  ngOnDestroy() {
    if (this.updateTimeout) {
      clearTimeout(this.updateTimeout);
    }
  }
}