import { Component, OnInit } from '@angular/core';
import { VetementService } from '../service/vetement';
import { ActivatedRoute, Router } from '@angular/router';
import { Vetement } from '../model/vetement.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update-vetement',
  imports: [FormsModule,CommonModule],
  templateUrl: './update-vetement.html',
  styles: ``
})
export class UpdateVetement implements OnInit {
  currentVetement! : Vetement;
  constructor(private VetementService : VetementService ,private activatedRoute : ActivatedRoute , private route : Router
  ){
  }
  ngOnInit(): void {
    this.currentVetement=this.VetementService.consulterVetement(this.activatedRoute.snapshot.params['id'])
  }
  updateVetement(){
    this.VetementService.updateVetement(this.currentVetement);
    this.route.navigate(['vetement']);
  }
 }
