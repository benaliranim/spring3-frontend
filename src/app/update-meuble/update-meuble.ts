import { Component, OnInit } from '@angular/core';
import { MeubleService } from '../service/meuble';
import { ActivatedRoute, Router } from '@angular/router';
import { Meuble } from '../model/meuble.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TypeMeuble } from '../model/typemeuble.model';

@Component({
  selector: 'app-update-Meuble',
  imports: [FormsModule, CommonModule],
  templateUrl: './update-Meuble.html',
  styles: ``
})
export class UpdateMeuble implements OnInit {
  currentMeuble: Meuble = new Meuble();
  TypeMeubles: TypeMeuble[] = [];
  updatedColId: number = 0;
  MeubleId!: number;

  constructor(
    private MeubleService: MeubleService,
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.MeubleId = +this.activatedRoute.snapshot.params['id'];
    console.log('ID du meuble à modifier:', this.MeubleId);

    this.loadTypeMeubles();
    this.loadMeuble();
  }

  loadTypeMeubles() {
    this.MeubleService.listeTypeMeuble().subscribe({
      next: (cols) => {
        this.TypeMeubles = cols;
        console.log('TypeMeubles chargées:', this.TypeMeubles);
      },
      error: (err) => {
        console.error('Erreur chargement TypeMeubles:', err);
      }
    });
  }

  loadMeuble() {
    this.MeubleService.consulterMeuble(this.MeubleId).subscribe({
      next: (vet) => {
        console.log('Meuble reçu:', vet);
        
        // Assurez-vous que toutes les propriétés sont copiées
        this.currentMeuble = {
          idMeuble: vet.idMeuble,
          nomMeuble: vet.nomMeuble,
          prixMeuble: vet.prixMeuble,
          email: vet.email,
          dateCreation: vet.dateCreation,
          TypeMeuble: vet.TypeMeuble
        };
        
        this.updatedColId = vet.TypeMeuble?.idTypeMeuble || 0;
        console.log('Meuble après assignation:', this.currentMeuble);
        console.log('TypeMeuble ID sélectionnée:', this.updatedColId);
      },
      error: (err) => {
        console.error('Erreur chargement meuble:', err);
        alert('Erreur lors du chargement du meuble');
      }
    });
  }

  updateMeuble() {
    console.log('Données avant envoi:', this.currentMeuble);
    console.log('ID du meuble:', this.currentMeuble.idMeuble);

    // S'assurer que l'ID est présent
    if (!this.currentMeuble.idMeuble) {
      this.currentMeuble.idMeuble = this.MeubleId;
    }

    // Mettre à jour la TypeMeuble
    const selectedTypeMeuble = this.TypeMeubles.find(col => col.idTypeMeuble == this.updatedColId);
    if (selectedTypeMeuble) {
      this.currentMeuble.TypeMeuble = selectedTypeMeuble;
    }

    this.MeubleService.updateMeuble(this.currentMeuble).subscribe({
      next: (updatedVet) => {
        console.log('Meuble mis à jour avec succès:', updatedVet);
        this.router.navigate(['meubles']);
      },
      error: (err) => {
        console.error('Erreur lors de la mise à jour:', err);
        alert('Erreur lors de la mise à jour: ' + err.message);
      }
    });
  }
}
