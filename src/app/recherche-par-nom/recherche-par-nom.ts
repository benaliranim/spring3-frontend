import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Vetement } from '../model/vetement.model';
import { VetementService } from '../service/vetement';

@Component({
  selector: 'app-recherche-par-nom',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recherche-par-nom.html',
  styleUrls: ['./recherche.css']
})
export class RechercheParNomComponent implements OnInit {
  nomVetement!: string;
  allvetements: Vetement[] = [];  // ✅ corrigé
  vetements: Vetement[] = [];
  searchTerm!: string;
  idCol!: number;

  constructor(private vetementService: VetementService) {}

  ngOnInit(): void {
    this.allvetements = this.vetementService.listevetements();
    this.vetements = this.allvetements;
  }

  onKeyUp(filterText: string) {
    this.vetements = this.allvetements.filter(item =>
      item.nomvetement.toLowerCase().includes(filterText.toLowerCase())
    );
  }
}
