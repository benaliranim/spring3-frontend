import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { vetement } from '../model/vetement.model';
import { vetementService } from '../service/vetement';
import { collection } from '../model/collection.model';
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
  collections! : collection[];
  newIdCat! : number;
  newcollection! : collection;


  constructor(private vetementService: vetementService,
              private router :Router
   ) {}



  ngOnInit() {
    this.collections = this.vetementService.listecollections();
  }


  addvetement(){this.newcollection = this.vetementService.consultercollection(this.newIdCat);
    this.newvetement.collection = this.newcollection;
    this.vetementService.ajoutervetement(this.newvetement);
    this.router.navigate(['vetement']);

  }


}