import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { vetement } from '../model/vetement.model';
import { vetementService } from '../service/vetement';
import { Categorie } from '../model/categorie.model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-vetement',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './add-vetement.html'
})
export class AddvetementComponent implements OnInit {

  newvetement = new vetement();
  message! : string;
  categories! : Categorie[];
  newIdCat! : number;
  newCategorie! : Categorie;


  constructor(private vetementService: vetementService,
              private router :Router
   ) {}



  ngOnInit() {
    this.categories = this.vetementService.listeCategories();
  }


  addvetement(){this.newCategorie = this.vetementService.consulterCategorie(this.newIdCat);
    this.newvetement.categorie = this.newCategorie;
    this.vetementService.ajoutervetement(this.newvetement);
    this.router.navigate(['vetement']);

  }


}