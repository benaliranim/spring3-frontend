import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Collection } from '../model/collection.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-collection',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './update-collection.html',
  styles: ``
})
export class UpdateCollectionComponent implements OnInit {

  @Input()
  collection! : Collection;

  @Output() 
  collectionUpdated = new EventEmitter<Collection>();

  @Input()
  ajout!:boolean;



  ngOnInit(): void {
    console.log("ngOnInit du composant UpdateCollection ",this.collection);
  }


  saveCollection(){
      this.collectionUpdated.emit(this.collection);
    }
  

  }