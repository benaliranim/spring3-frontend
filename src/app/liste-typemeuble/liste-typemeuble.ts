import { Component, OnInit } from '@angular/core';
import { TypeMeuble } from '../model/typemeuble.model';
import { MeubleService } from '../service/meuble';
import { CommonModule } from '@angular/common';
import { UpdateTypeMeubleComponent } from '../update-typemeuble/update-typemeuble';

@Component({
  selector: 'app-liste-TypeMeuble',
  standalone: true,
  imports: [CommonModule, UpdateTypeMeubleComponent],
  templateUrl: './liste-TypeMeuble.html',
  styles: ``
})
export class ListeTypeMeublesComponent implements OnInit {
  TypeMeubles: TypeMeuble[] = []; // ✅ INITIALISER AVEC UN TABLEAU VIDE
  updatedCol: TypeMeuble = {"idTypeMeuble": 0, "nomTypeMeuble": "", "descriptionTypeMeuble": ""};
  ajout: boolean = true;
  errorMessage: string = '';

  constructor(private MeubleService: MeubleService) { }

  ngOnInit(): void {
    this.chargerTypeMeubles();
  }

  TypeMeubleUpdated(col: TypeMeuble) {
    if (this.ajout) {
      // Mode ajout - on attend la sauvegarde
      return;
    } else {
      // ✅ Mode modification - mise à jour immédiate dans le tableau
      const index = this.TypeMeubles.findIndex(c => c.idTypeMeuble === col.idTypeMeuble);
      if (index !== -1) {
        this.TypeMeubles[index] = { ...col };
      }
    }
  }

  saveTypeMeuble(col: TypeMeuble) {
    if (this.ajout) {
      // AJOUT
      this.MeubleService.ajouterTypeMeuble(col).subscribe({
        next: () => {
          this.chargerTypeMeubles();
          this.reinitialiserFormulaire();
        },
        error: (err) => {
          this.errorMessage = 'Erreur lors de l\'ajout: ' + err.message;
        }
      });
    } else {
      // MODIFICATION
      this.MeubleService.updateTypeMeuble(col).subscribe({
        next: () => {
          this.chargerTypeMeubles();
          this.reinitialiserFormulaire();
        },
        error: (err) => {
          this.errorMessage = 'Erreur lors de la modification: ' + err.message;
          this.chargerTypeMeubles();
        }
      });
    }
  }

  chargerTypeMeubles() {
    this.MeubleService.listeTypeMeuble().subscribe({
      next: (cols) => {
        this.TypeMeubles = cols;
      },
      error: (err) => {
        this.TypeMeubles = []; // ✅ EN CAS D'ERREUR, INITIALISER AVEC TABLEAU VIDE
      }
    });
  }

  updateCol(col: TypeMeuble) {
    this.updatedCol = {...col};
    this.ajout = false;  
  }

  reinitialiserFormulaire() {
    this.updatedCol = { idTypeMeuble: 0, nomTypeMeuble: '', descriptionTypeMeuble: '' };
    this.ajout = true;
    this.errorMessage = '';
  }
}
