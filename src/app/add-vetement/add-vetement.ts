import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Vetement } from '../model/vetement.model';
import { VetementService } from '../service/vetement';
import { Collection } from '../model/collection.model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-vetement',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './add-vetement.html'
})
export class AddvetementComponent implements OnInit {

  newvetement = new Vetement();
  message! : string;
  Collections! : Collection[];
  newIdCol! : number;
  newCollection! : Collection;


  constructor(private vetementService: VetementService,
              private router :Router
   ) {}



  ngOnInit() {
    this.Collections = this.vetementService.listeCollections();
  }

  addvetement(){this.newCollection = this.vetementService.consulterCollection(this.newIdCol);
    this.newvetement.collection = this.newCollection;
    this.vetementService.ajoutervetement(this.newvetement);
    this.router.navigate(['vetement']);

  }


}