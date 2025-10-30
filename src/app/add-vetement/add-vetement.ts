import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Vetement } from '../model/vetement.model';
import { VetementService } from '../service/vetement';
import { Collection } from '../model/collection.model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-vetement',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './add-vetement.html',
})
export class AddvetementComponent implements OnInit {

  // propriétés avec les mêmes noms que ton ancien code
  newvetement = new Vetement();
  message!: string;
  Collections!: Collection[];
  newIdCol!: number;
  newCollection!: Collection;
  myForm!: FormGroup;

  constructor(
    private vetementService: VetementService,
    private router: Router,
    private formBuilder: FormBuilder
  ) {}

  ngOnInit(): void {
    // Charger la liste des collections
    this.Collections = this.vetementService.listeCollections();

    // Initialiser le formulaire réactif
    this.myForm = this.formBuilder.group({
      idvetement: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      nomvetement: ['', [Validators.required, Validators.minLength(3)]],
      prixvetement: [0, [Validators.required, Validators.min(0)]],
      dateCreation: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      idCol: ['', Validators.required],
    });
  }

  // méthode d’ajout — même nom qu’avant
  addvetement(): void {
    const formValues = this.myForm.value;

    // Vérifier si l'ID existe déjà
    const existingIds = this.vetementService.listevetements().map(v => v.idvetement);
    if (existingIds.includes(Number(formValues.idvetement))) {
      alert("Cet ID existe déjà ! Veuillez en choisir un autre.");
      return;
    }

    // Créer le vêtement à ajouter
    const vetementToAdd: Vetement = {
      idvetement: formValues.idvetement,
      nomvetement: formValues.nomvetement,
      prixvetement: formValues.prixvetement,
      dateCreation: formValues.dateCreation,
      email: formValues.email,
      collection: this.vetementService.consulterCollection(formValues.idCol),
    };

    // Ajouter et rediriger
    this.vetementService.ajoutervetement(vetementToAdd);
    this.router.navigate(['vetement']);
  }
}
