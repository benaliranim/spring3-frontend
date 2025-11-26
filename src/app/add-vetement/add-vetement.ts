import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { VetementService } from '../service/vetement';

@Component({
  selector: 'app-add-vetement',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './add-vetement.html',
})
export class AddvetementComponent implements OnInit {

  myForm!: FormGroup;
  Collections: any[] = [];

  constructor(
    private vetementService: VetementService,
    private router: Router,
    private formBuilder: FormBuilder
  ) {}

  ngOnInit(): void {
    // Charger les collections
    this.vetementService.listeCollection().subscribe({
      next: (cols) => {
        this.Collections = cols._embedded?.collections || [];
        console.log('Collections chargées:', this.Collections);
      }
    });

    // ✅ FORMULAIRE SANS ID - Spring génère l'ID automatiquement
    this.myForm = this.formBuilder.group({
      nomVetement: ['', [Validators.required, Validators.minLength(3)]],
      prixVetement: ['', [Validators.required, Validators.min(1)]],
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

    // Trouver la collection complète
    const selectedCol = this.Collections.find(col => col.idCol == formValues.idCol);
    
    if (!selectedCol) {
      alert('Collection non trouvée!');
      return;
    }

    // ✅ NE PAS ENVOYER idVetement - Spring le génère automatiquement
    const data: any = {
      nomVetement: formValues.nomVetement,
      prixVetement: Number(formValues.prixVetement),
      dateCreation: formValues.dateCreation,
      email: formValues.email,
      collection: selectedCol
    };

    console.log('Données envoyées (sans ID):', data);

    this.vetementService.ajoutervetement(data).subscribe({
      next: () => {
        this.router.navigate(['vetements']);
      },
      error: (err) => {
        console.error('Erreur:', err);
        alert('Erreur lors de l\'ajout: ' + err.message);
      }
    });
  }
}