import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Vetement } from '../model/vetement.model';
import { VetementService } from '../service/vetement';
import { RouterLink } from '@angular/router';
import { Collection } from '../model/collection.model';

@Component({
  selector: 'app-recherche-par-collection',
  imports: [CommonModule,RouterLink,FormsModule],
  templateUrl: './recherche-par-collection.html',
  styles: ``
})
export class RechercheParCollectionComponent implements OnInit {
  vetements : Vetement[]=[];
  IdCollection! : number;
  collections! : Collection[];
  constructor(private vetementService : VetementService){
    
  }
 ngOnInit(): void{
    this.vetementService.listeCollection().subscribe({
        next: (cols) => {
          this.collections = cols._embedded.collections;
          console.log('Collections chargées:', this.collections);
        },
        error: (err) => {
          console.error('Erreur lors du chargement des collections:', err);
        }
      });
  
 }
 
 supprimerVetement(vete: Vetement) {
  //supprimer le vetement vete du tableau vetements
  const index = this.vetements.indexOf(vete, 0);
  if (index > -1) {
    this.vetements.splice(index, 1);
  }
  //ou Bien
  /*  this.vetements.forEach((cur, index) => {
        if(vete.idVetement === cur.idVetement) {
              this.vetements.splice(index, 1);
           }
     }); */
}
 onChange() {
  console.log('Recherche pour collection ID:', this.IdCollection);
    this.vetementService.rechercherParCollection(this.IdCollection).subscribe({
      next: (vetements) => {
        this.vetements = vetements;
        console.log('Vêtements filtrés:', this.vetements);
      },
      error: (err) => {
        console.error('Erreur lors de la recherche par collection:', err);
        this.vetements=[];
      }
    });
  
}
}
