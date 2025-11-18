import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { VetementService } from '../service/vetement';
import { Vetement } from '../model/vetement.model';
import { Collection } from '../model/collection.model';

@Component({
  selector: 'app-add-vetement',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './add-vetement.html',
})
export class AddvetementComponent implements OnInit {

  myForm!: FormGroup;
  Collections: Collection[] = [];

  constructor(
    private vetementService: VetementService,
    private router: Router,
    private formBuilder: FormBuilder
  ) {}

  ngOnInit(): void {
    // Charger les collections existantes depuis le service
    this.Collections = this.vetementService.listeCollections();

    // Initialiser le formulaire réactif
    this.myForm = this.formBuilder.group({
      idvetement: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      nomvetement: ['', [Validators.required, Validators.minLength(3)]],
      prixvetement: ['', [Validators.required, Validators.min(1)]],
      dateCreation: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      idCol: ['', Validators.required],
    });
  }

  addvetement(): void {
    if (this.myForm.invalid) {
      this.myForm.markAllAsTouched();
      return;
    }

    const formValues = this.myForm.value;

    // Vérifier si l'ID existe déjà
    const existingIds = this.vetementService.listevetements().map(v => v.idvetement);
    if (existingIds.includes(Number(formValues.idvetement))) {
      alert('Cet ID existe déjà ! Veuillez en choisir un autre.');
      return;
    }

    // Créer le vêtement à ajouter
    const vetementToAdd: Vetement = {
      idvetement: Number(formValues.idvetement),
      nomvetement: formValues.nomvetement,
      prixvetement: Number(formValues.prixvetement),
      dateCreation: new Date(formValues.dateCreation),
      email: formValues.email,
      collection: this.vetementService.consulterCollection(Number(formValues.idCol))
    };

    // Ajouter le vêtement via le service
    this.vetementService.ajoutervetement(vetementToAdd);


    this.router.navigate(['vetements']);
  }
}
