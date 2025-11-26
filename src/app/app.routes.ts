import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { AddvetementComponent } from './add-vetement/add-vetement';
import { VetementComponent } from './vetement/vetement';
import { Updatevetement} from './update-vetement/update-vetement';
import { Login } from './login/login';
import { Forbidden } from './forbidden/forbidden';
import { vetementGuard } from './service/vetement-guard';
import { ListeCollectionsComponent } from './liste-collection/liste-collection';
import { RechercheParNomComponent } from './recherche-par-nom/recherche-par-nom';
import { RechercheParCollectionComponent } from './recherche-par-collection/recherche-par-collection';
export const routes: Routes = [
    {path:"vetements",component:VetementComponent},
    {path:"add-vetement",component:AddvetementComponent,canActivate:[vetementGuard]},
    {path:"update-vetement/:id",component:Updatevetement},
    {path: "rechercheParCollection", component : RechercheParCollectionComponent},
    { path: 'rechercheParNom', component: RechercheParNomComponent },
    {path:'app-forbidden',component:Forbidden},
    {path:'listeCollections',component:ListeCollectionsComponent},
    {path:'app-login',component:Login},
    {path:"",redirectTo:"vetements",pathMatch:"full"}
];
