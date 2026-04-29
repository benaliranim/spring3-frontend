import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Meuble } from '../model/meuble.model';
import { MeubleService } from '../service/meuble';
import { RouterLink } from '@angular/router';
import { TypeMeuble } from '../model/typemeuble.model';

@Component({
  selector: 'app-recherche-par-TypeMeuble',
  imports: [CommonModule,RouterLink,FormsModule],
  templateUrl: './recherche-par-TypeMeuble.html',
  styles: ``
})
export class RechercheParTypeMeubleComponent implements OnInit {
  Meubles : Meuble[]=[];
  IdTypeMeuble! : number;
  TypeMeubles! : TypeMeuble[];
  constructor(private MeubleService : MeubleService){
    
  }
 ngOnInit(): void{
    this.MeubleService.listeTypeMeuble().subscribe({
        next: (cols) => {
          this.TypeMeubles = cols;
          console.log('TypeMeubles chargées:', this.TypeMeubles);
        },
        error: (err) => {
          console.error('Erreur lors du chargement des TypeMeubles:', err);
        }
      });
  
 }
 
 supprimerMeuble(vete: Meuble) {
  //supprimer le Meuble vete du tableau Meubles
  const index = this.Meubles.indexOf(vete, 0);
  if (index > -1) {
    this.Meubles.splice(index, 1);
  }
  //ou Bien
  /*  this.Meubles.forEach((cur, index) => {
        if(vete.idMeuble === cur.idMeuble) {
              this.Meubles.splice(index, 1);
           }
     }); */
}
 onChange() {
  console.log('Recherche pour TypeMeuble ID:', this.IdTypeMeuble);
    this.MeubleService.rechercherParTypeMeuble(this.IdTypeMeuble).subscribe({
      next: (Meubles) => {
        this.Meubles = Meubles;
        console.log('Meubles filtrés:', this.Meubles);
      },
      error: (err) => {
        console.error('Erreur lors de la recherche par TypeMeuble:', err);
        this.Meubles=[];
      }
    });
  
}
}
