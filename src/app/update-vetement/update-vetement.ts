import { Component, OnInit } from '@angular/core';
import { VetementService } from '../service/vetement';
import { ActivatedRoute, Router } from '@angular/router';
import { Vetement } from '../model/vetement.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Collection } from '../model/collection.model';

@Component({
  selector: 'app-update-vetement',
  imports: [FormsModule,CommonModule],
  templateUrl: './update-vetement.html',
  styles: ``
})
export class Updatevetement implements OnInit {
  currentvetement= new Vetement();
  collections! : Collection[];
  updatedColId! : number;
  constructor(private vetementService : VetementService ,private activatedRoute : ActivatedRoute , private route : Router
  ){
  }
  ngOnInit(): void {
    this.collections = this.vetementService.listeCollections();
    this.currentvetement=this.vetementService.consultervetement(this.activatedRoute.snapshot.params['id'])
    this.updatedColId=this.currentvetement.collection.idCol;

  }
  updatevetement(){
    this.currentvetement.collection=this.vetementService.consulterCollection(this.updatedColId);
    this.vetementService.updatevetement(this.currentvetement);
    this.route.navigate(['vetements']);
  }
 }