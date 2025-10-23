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
  vetements! : Vetement[];
  IdCollection! : number;
  collections! : Collection[];
  constructor(private vetementService : VetementService){
    
  }
 ngOnInit(): void{
  this.collections=this.vetementService.listeCollections();
  this.vetements=[]
  
 }
 
 supprimerVetement(vete: Vetement) {
  //supprimer le vetement vete du tableau vetements
  const index = this.vetements.indexOf(vete, 0);
  if (index > -1) {
    this.vetements.splice(index, 1);
  }
  //ou Bien
  /*  this.vetements.forEach((cur, index) => {
        if(vete.idvetement === cur.idvetement) {
              this.vetements.splice(index, 1);
           }
     }); */
}
 onChange() {
  console.log(this.IdCollection);
  this.vetements=this.vetementService.rechercherParCollection(this.IdCollection);
  } 
  
}
