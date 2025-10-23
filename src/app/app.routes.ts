import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { AddvetementComponent } from './add-vetement/add-vetement';
import { VetementComponent } from './vetement/vetement';
import { Updatevetement} from './update-vetement/update-vetement';
import{RechercheParCollectionComponent} from './recherche-par-collection/recherche-par-collection';
import { RechercheParNomComponent } from './recherche-par-nom/recherche-par-nom';

export const routes: Routes = [
    {path:"vetement",component:VetementComponent},
    {path:"add-vetement",component:AddvetementComponent},
    {path:"update-vetement/:id",component:Updatevetement},
    {path: "rechercheParCollection", component : RechercheParCollectionComponent},
    { path: 'rechercheParNom', component: RechercheParNomComponent },
    {path:"",redirectTo:"vetement",pathMatch:"full"}
];
