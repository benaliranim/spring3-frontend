import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Meuble } from '../model/meuble.model';
import { MeubleService } from '../service/meuble';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-recherche-par-nom',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterLink],
  templateUrl: './recherche-par-nom.html',
  styleUrls: ['./recherche.css']
})
export class RechercheParNomComponent implements OnInit {
  nomMeuble!: string;
  allMeubles: Meuble[] = []; 
  Meubles: Meuble[] = [];
  searchTerm!: string;
  idTypeMeuble!: number;

  constructor(private MeubleService: MeubleService) {}

  ngOnInit(): void {
    this.MeubleService.listeMeubles().subscribe({
        next: (Meubles) => {
          this.allMeubles = Meubles;
          this.Meubles = this.allMeubles;
          console.log('Meubles chargés:', this.Meubles);
        },
        error: (err) => {
          console.error('Erreur lors du chargement des meubles:', err);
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
  onKeyUp(filterText: string) {
    this.Meubles = this.allMeubles.filter(item =>
      item.nomMeuble.toLowerCase().includes(filterText.toLowerCase())
    );
  }
}
