import { Component, OnInit } from '@angular/core';
import { vetementService } from '../service/vetement';
import { ActivatedRoute, Router } from '@angular/router';
import { vetement } from '../model/vetement.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { collection } from '../model/collection.model';

@Component({
  selector: 'app-update-vetement',
  imports: [FormsModule,CommonModule],
  templateUrl: './update-vetement.html',
  styles: ``
})
export class Updatevetement implements OnInit {
  currentvetement! : vetement;
  collections! : collection[];
  updatedCatId! : number;
  constructor(private vetementService : vetementService ,private activatedRoute : ActivatedRoute , private route : Router
  ){
  }
  ngOnInit(): void {
    this.collections = this.vetementService.listecollections();
    this.currentvetement=this.vetementService.consultervetement(this.activatedRoute.snapshot.params['id'])
    this.updatedCatId=this.currentvetement.collection.idCat;

  }
  updatevetement(){
    this.currentvetement.collection=this.vetementService.consultercollection(this.updatedCatId);
    this.vetementService.updatevetement(this.currentvetement);
    this.route.navigate(['vetement']);
  }
 }