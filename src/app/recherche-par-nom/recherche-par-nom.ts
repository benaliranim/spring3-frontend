import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Vetement } from '../model/vetement.model';
import { VetementService } from '../service/vetement';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-recherche-par-nom',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterLink],
  templateUrl: './recherche-par-nom.html',
  styleUrls: ['./recherche.css']
})
export class RechercheParNomComponent implements OnInit {
  nomVetement!: string;
  allvetements: Vetement[] = []; 
  vetements: Vetement[] = [];
  searchTerm!: string;
  idCol!: number;

  constructor(private vetementService: VetementService) {}

  ngOnInit(): void {
    this.vetementService.listevetements().subscribe({
        next: (vetements) => {
          this.allvetements = vetements;
          this.vetements = this.allvetements;
          console.log('Vêtements chargés:', this.vetements);
        },
        error: (err) => {
          console.error('Erreur lors du chargement des vêtements:', err);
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
  onKeyUp(filterText: string) {
    this.vetements = this.allvetements.filter(item =>
      item.nomVetement.toLowerCase().includes(filterText.toLowerCase())
    );
  }
}
