
import { Component, OnInit } from '@angular/core';
import { Collection } from '../model/collection.model';
import { VetementService } from '../service/vetement';
import { CommonModule } from '@angular/common';
import { UpdateCollectionComponent } from '../update-collection/update-collection';

@Component({
  selector: 'app-liste-collection',
  standalone: true,
  imports: [CommonModule,UpdateCollectionComponent],
  templateUrl: './liste-collection.html',
  styles: ``
})
export class ListeCollectionsComponent implements OnInit {
  collections! : Collection[];
  updatedCol:Collection = {"idCol":0,"nomCol":""};

  ajout:boolean=true;

  constructor(private vetementService : VetementService) { }

  ngOnInit(): void {
    this.chargerCollections();
  }

  collectionUpdated(col: Collection) {
    if (this.ajout) {
      this.vetementService.ajouterCollection(col);
    } else {
      // Pour modification - trouver et mettre à jour
      const index = this.vetementService.collections.findIndex(c => c.idCol === col.idCol);
      if (index > -1) {
        this.vetementService.collections[index] = col;
      }
    }
    
    // Réinitialiser le formulaire
    this.updatedCol = { idCol: 0, nomCol: '' };
    this.ajout = true;
  
}
chargerCollections() {
  
  this.collections = this.vetementService.listeCollections();
  console.log('Collections chargées:', this.collections);
}
  updateCol(col:Collection) {
    this.updatedCol=col;
    this.ajout=false;  

  }



}
