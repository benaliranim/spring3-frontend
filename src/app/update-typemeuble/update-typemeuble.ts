import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { TypeMeuble } from '../model/typemeuble.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update-TypeMeuble',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-TypeMeuble.html',
  styles: ``
})
export class UpdateTypeMeubleComponent implements OnInit {

  @Input()
  TypeMeuble: TypeMeuble = { idTypeMeuble: 0, nomTypeMeuble: '', descriptionTypeMeuble: '' };

  @Output() 
  TypeMeubleUpdated = new EventEmitter<TypeMeuble>(); // Mise à jour temps réel

  @Output()
  TypeMeublesaved = new EventEmitter<TypeMeuble>(); // Sauvegarde finale

  @Input()
  ajout!: boolean;

  @Input()
  errorMessage: string = '';

  private updateTimeout: any;

  // ✅ MISE À JOUR EN TEMPS RÉEL AVEC DÉLAI POUR ÉVITER TROP DE REQUÊTES
  onInputChange() {
    if (!this.ajout && this.TypeMeuble.idTypeMeuble !== 0) {
      // Clear previous timeout
      if (this.updateTimeout) {
        clearTimeout(this.updateTimeout);
      }
      
      // Emit after a short delay (500ms)
      this.updateTimeout = setTimeout(() => {
        this.TypeMeubleUpdated.emit({...this.TypeMeuble});
      }, 500);
    }
  }

  ngOnInit(): void {
    console.log("ngOnInit du composant UpdateTypeMeuble ", this.TypeMeuble);
  }

  // ✅ SAUVEGARDE FINALE
  saveTypeMeuble() {
    if (this.ajout) {
      // Pour l'ajout, ne pas envoyer l'ID
      const TypeMeubleToAdd = {
        nomTypeMeuble: this.TypeMeuble.nomTypeMeuble,
        descriptionTypeMeuble: this.TypeMeuble.descriptionTypeMeuble
      };
      this.TypeMeublesaved.emit(TypeMeubleToAdd);
    } else {
      // Pour la modification, envoyer l'ID existant
      this.TypeMeublesaved.emit(this.TypeMeuble);
    }
  }

  // ✅ Annuler la modification
  cancelUpdate() {
    this.TypeMeublesaved.emit({ idTypeMeuble: 0, nomTypeMeuble: '', descriptionTypeMeuble: '' });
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
