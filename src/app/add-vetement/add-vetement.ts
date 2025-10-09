import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Vetement } from '../model/vetement.model';
import { VetementService } from '../service/vetement';
@Component({
  selector: 'app-add-vetement',
  imports: [FormsModule],
  templateUrl: './add-vetement.html',
})
export class AddVetement implements OnInit {
  newVetement = new Vetement();
  msg! : String;
  constructor(private VetementService : VetementService, private ActivatedRoute : ActivatedRoute , private route : Router){
  }
  ngOnInit(): void {
  }
  addVetement():void{
    this.VetementService.addVetement(this.newVetement);
    this.msg="Vetement "+this.newVetement.nomVetement+" ajouté avec successé"
    this.route.navigate(['vetement']);
  }
}
