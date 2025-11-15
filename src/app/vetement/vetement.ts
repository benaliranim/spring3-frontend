import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Vetement } from '../model/vetement.model';
import { VetementService } from '../service/vetement';
import { RouterLink } from '@angular/router';
import { Auth } from '../service/auth';
@Component({
  selector: 'app-vetement',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './vetement.html',
  styles: ``
})
export class VetementComponent implements OnInit {
  vetements! : Vetement[];
  constructor(private vetementService : VetementService , public authService: Auth){
    this.vetements=vetementService.listevetements()
  }
 ngOnInit(): void{
   
 }
 supprimerVetement(vetement : Vetement) : void{
  this.vetementService.supprimervetement(vetement);
 }
 
}
