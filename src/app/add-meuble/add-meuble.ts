import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MeubleService } from '../service/meuble';

@Component({
  selector: 'app-add-Meuble',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './add-Meuble.html',
})
export class AddMeubleComponent implements OnInit {

  myForm!: FormGroup;
  TypeMeubles: any[] = [];

  constructor(
    private MeubleService: MeubleService,
    private router: Router,
    private formBuilder: FormBuilder
  ) {}

  ngOnInit(): void {
    // Charger les TypeMeubles
    this.MeubleService.listeTypeMeuble().subscribe({
      next: (cols) => {
        this.TypeMeubles = cols;
        console.log('TypeMeubles chargées:', this.TypeMeubles);
      }
    });

    // ✅ FORMULAIRE SANS ID - Spring génère l'ID automatiquement
    this.myForm = this.formBuilder.group({
      nomMeuble: ['', [Validators.required, Validators.minLength(3)]],
      prixMeuble: ['', [Validators.required, Validators.min(1)]],
      dateCreation: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      idTypeMeuble: ['', Validators.required],
    });
  }

  addMeuble(): void {
    if (this.myForm.invalid) {
      this.myForm.markAllAsTouched();
      return;
    }

    const formValues = this.myForm.value;

    // Trouver la TypeMeuble complète
    const selectedCol = this.TypeMeubles.find(col => col.idTypeMeuble == formValues.idTypeMeuble);
    
    if (!selectedCol) {
      alert('TypeMeuble non trouvée!');
      return;
    }

    // ✅ NE PAS ENVOYER idMeuble - Spring le génère automatiquement
    const data: any = {
      nomMeuble: formValues.nomMeuble,
      prixMeuble: Number(formValues.prixMeuble),
      dateCreation: formValues.dateCreation,
      email: formValues.email,
      TypeMeuble: selectedCol
    };

    console.log('Données envoyées (sans ID):', data);

    this.MeubleService.ajouterMeuble(data).subscribe({
      next: () => {
        this.router.navigate(['meubles']);
      },
      error: (err) => {
        console.error('Erreur:', err);
        alert('Erreur lors de l\'ajout: ' + err.message);
      }
    });
  }
}
