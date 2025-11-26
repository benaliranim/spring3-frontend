import { Component, OnInit } from '@angular/core';
import { VetementService } from '../service/vetement';
import { ActivatedRoute, Router } from '@angular/router';
import { Vetement } from '../model/vetement.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Collection } from '../model/collection.model';

@Component({
  selector: 'app-update-vetement',
  imports: [FormsModule, CommonModule],
  templateUrl: './update-vetement.html',
  styles: ``
})
export class Updatevetement implements OnInit {
  currentvetement: any = {};
  collections: any[] = [];
  updatedColId: number = 0;

  constructor(
    private vetementService: VetementService,
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.activatedRoute.snapshot.params['id'];
    
    this.vetementService.listeCollection().subscribe(cols => {
      this.collections = cols._embedded?.collections || [];
    });

    this.vetementService.consultervetement(id).subscribe(vet => {
      this.currentvetement = vet;
      this.updatedColId = vet.collection?.idCol || 0;
    });
  }

  updatevetement() {
    const selectedCollection = this.collections.find(col => col.idCol == this.updatedColId);
    if (selectedCollection) {
      this.currentvetement.collection = selectedCollection;
    }

    this.vetementService.updatevetement(this.currentvetement).subscribe(() => {
      this.router.navigate(['vetements']);
    });
  }
}