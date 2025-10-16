import { Injectable } from '@angular/core';
import { vetement } from '../model/vetement.model';
import { collection } from '../model/collection.model';

@Injectable({
  providedIn: 'root',
})
export class vetementService {
  vetements:vetement[]; //un tableau de vetement
  vetement!:vetement;
  collections: collection[];

  constructor() {
    this.collections = [
      { idCat: 1, nomCat: 'été 2025' },
      { idCat: 2, nomCat: 'automne-hiver' },
    ];

    this.vetements = [
      {
        idvetement: 1,
        nomvetement: 'Robe',
        prixvetement: '60Dt',
        dateCreation: new Date('01/06/2025'),
        collection: { idCat: 1, nomCat: 'été 2025' },
      },
      {
        idvetement: 2,
        nomvetement: 'Veste',
        prixvetement: '120Dt',
        dateCreation: new Date('02/17/2025'),
        collection: { idCat: 2, nomCat: 'automne-hiver' },
      },
      {
        idvetement: 3,
        nomvetement: 'Jupe',
        prixvetement: '90Dt',
        dateCreation: new Date('09/20/2025'),
        collection: { idCat: 1, nomCat: 'été 2025' },
      },
    ];
  }

  listevetements(): vetement[] {
    return this.vetements;
  }

  ajoutervetement(vete: vetement) {
    this.vetements.push(vete);
  }

  supprimervetement(vete: vetement) {
    //supprimer le vetement vete du tableau vetements
    const index = this.vetements.indexOf(vete, 0);
    if (index > -1) {
      this.vetements.splice(index, 1);
    }
    //ou Bien
    /*  this.vetements.forEach((cur, index) => {
          if(vete.idvetement === cur.idvetement) {
                this.vetements.splice(index, 1);
             }
       }); */
  }

  consultervetement(id: number): vetement {
    this.vetement = this.vetements.find((p) => p.idvetement == id)!;
    return this.vetement;
  }

  triervetements() {
    this.vetements = this.vetements.sort((n1, n2) => {
      if (n1.idvetement! > n2.idvetement!) {
        return 1;
      }
      if (n1.idvetement! < n2.idvetement!) {
        return -1;
      }
      return 0;
    });
  }

  updatevetement(v:vetement) {
    // console.log(p);
    this.supprimervetement(v);
    this.ajoutervetement(v);
    this.triervetements();
  }


  listecollections():collection[] {
    return this.collections;
  }

consultercollection(id:number): collection{
        return this.collections.find(cat => cat.idCat  == id)!;
         }


}