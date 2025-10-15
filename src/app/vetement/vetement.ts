import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { vetement } from '../model/vetement.model';
import { vetementService } from '../service/vetement';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-vetement',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './vetement.html',
  styles: ``
})
export class VetementComponent implements OnInit {
  vetements! : vetement[];
  constructor(private vetementService : vetementService){
    this.vetements=vetementService.listevetements()
  }
 ngOnInit(): void{
   
 }
 supprimerVetement(vetement : vetement) : void{
  this.vetementService.supprimervetement(vetement);
 }
 
}
