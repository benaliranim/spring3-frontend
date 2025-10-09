import { Injectable } from '@angular/core';
import { Vetement } from '../model/vetement.model';


@Injectable({
  providedIn: 'root'
})
export class VetementService {
   vetements: Vetement[];
  constructor() {
    this.vetements = [
      {
        idVetement: 1,
        nomVetement: 'T-Shirt Basic',
        prixVetement: 20,
        dateCreation: new Date('01/25/2025'),
      },
      {
        idVetement: 2,
        nomVetement: 'Robe été',
        prixVetement: 50,
        dateCreation: new Date('08/20/2025'),
      },
      {
        idVetement: 3,
        nomVetement: 'Veste en Jean',
        prixVetement: 60,
        dateCreation: new Date('02/17/2025'),
      },
    ];
  }
  listVetement() : Vetement[]{
    return this.vetements;
  }
  addVetement(nwVetement : Vetement): void{
    this.vetements.push(nwVetement);
  }
  supprimerVetement(vetement : Vetement) : void{
  let conf=confirm("vous etes sur ?");
  if (conf) {
    const index=this.vetements.indexOf(vetement);
  if (index>-1) {
    this.vetements.splice(index,1);
  }
  }
 }
 consulterVetement(id:number): Vetement{
  return this.vetements.find(p => p.idVetement == id)!;

}
updateVetement(vet: Vetement){
 const index = this.vetements.indexOf(vet, 0);
 if (index > -1) {
    this.vetements.splice(index, 1);
    this.vetements.splice(index,0,vet);
  }
 }
}
