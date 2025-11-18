import { Injectable } from '@angular/core';
import { Vetement } from '../model/vetement.model';
import { Collection } from '../model/collection.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

const httpOptions = {
  headers: new HttpHeaders( {'Content-Type': 'application/json'} )
};

@Injectable({
  providedIn: 'root',
})
export class VetementService {
  vetements:Vetement[]; //un tableau de vetement
  vetement!:Vetement;
  collection=new Collection();
  collections: Collection[];
  vetementsRecherche: Vetement[] = [];
  apiURLCol= 'http://localhost:8080/vetements/col';
 
  constructor(private http: HttpClient) {
    this.collections = [
  { idCol: 1, nomCol: 'été 2025' },
  { idCol: 2, nomCol: 'Automne 2025' },
  { idCol: 3, nomCol: 'Hiver 2025' },
  { idCol: 4, nomCol: 'Printemps 2025' },
];

this.vetements = [
  { 
    idvetement: 1,
    nomvetement: 'Robe',
    prixvetement: 60,
    dateCreation: new Date('2025-06-01'),
    collection: { idCol: 1, nomCol: 'été 2025' },
    email: 'robe@gmail.com' 
  },
  {
    idvetement: 2,
    nomvetement: 'Veste',
    prixvetement: 120,
    dateCreation: new Date('2025-02-17'),
    collection: { idCol: 2, nomCol: 'Automne 2025' },
    email: 'veste@gmail.com' 
  },
  {
    idvetement: 3,
    nomvetement: 'Jupe',
    prixvetement: 90,
    dateCreation: new Date('2025-09-20'),
    collection: { idCol: 1, nomCol: 'été 2025' },
    email: 'jupe@gmail.com' 
  },
  {
    idvetement: 4,
    nomvetement: 'Manteau',
    prixvetement: 180,
    dateCreation: new Date('2025-12-10'),
    collection: { idCol: 3, nomCol: 'Hiver 2025' },
    email: 'manteau@gmail.com' 
  },
  {
    idvetement: 5,
    nomvetement: 'Pull',
    prixvetement: 75,
    dateCreation: new Date('2025-11-05'),
    collection: { idCol: 3, nomCol: 'Hiver 2025' },
    email: 'pull@gmail.com' 
  },
  {
    idvetement: 6,
    nomvetement: 'T-shirt',
    prixvetement: 40,
    dateCreation: new Date('2025-05-10'),
    collection: { idCol: 1, nomCol: 'été 2025' },
    email: 'tshirt@gmail.com' 
  },
  {
    idvetement: 7,
    nomvetement: 'Chemise',
    prixvetement: 85,
    dateCreation: new Date('2025-03-25'),
    collection: { idCol: 4, nomCol: 'Printemps 2025' },
    email: 'chemise@gmail.com' 
  },
];

    
  }

  listevetements(): Vetement[] {
    return this.vetements;
  }

  ajoutervetement(vete: Vetement) {
    this.vetements.push(vete);
  }

  supprimervetement(vete: Vetement) {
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

  consultervetement(id: number): Vetement {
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

  updatevetement(v:Vetement) {
    // console.log(p);
    this.supprimervetement(v);
    this.ajoutervetement(v);
    this.triervetements();
  }


  listeCollections():Collection[] {
    return this.collections;
  }
  listeCollection(): Observable<any> {
    return this.http.get('http://localhost:8080/collections'); // Adaptez l'URL
  }
  
  consulterCollection(id:number): Collection{
        return this.collections.find(col => col.idCol  == id)!;
         }
         
  rechercherParCollection(idCol: number): Vetement[] {
    this.vetementsRecherche=[];

    this.vetements.forEach((cur, index)=>{
      if(idCol==cur.collection.idCol){
        console.log("cur "+cur);
        this.vetementsRecherche.push(cur);
      }
    });

    return this.vetementsRecherche;
         
          }  
  ajouterCollection(col: Collection): void {
    col.idCol = this.collections.length + 1;
    this.collections.push(col);
  }
  

}


