import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { AddMeubleComponent } from './add-meuble/add-meuble';
import { MeubleComponent } from './meuble/meuble';
import { UpdateMeuble} from './update-meuble/update-meuble';
import { Login } from './login/login';
import { Forbidden } from './forbidden/forbidden';
import { MeubleGuard } from './service/meuble-guard';
import { ListeTypeMeublesComponent } from './liste-typemeuble/liste-typemeuble';
import { RechercheParNomComponent } from './recherche-par-nom/recherche-par-nom';
import { RechercheParTypeMeubleComponent } from './recherche-par-typemeuble/recherche-par-typemeuble';
import { RegisterComponent } from './register/register';
import { VerifEmailComponent } from './verif-email/verif-email';
export const routes: Routes = [
    {path:"meubles",component:MeubleComponent},
    {path:"add-meuble",component:AddMeubleComponent,canActivate:[MeubleGuard]},
    {path:"update-meuble/:id",component:UpdateMeuble},
    {path: "rechercheParTypeMeuble", component : RechercheParTypeMeubleComponent},
    { path: 'rechercheParNom', component: RechercheParNomComponent },
    {path:'app-forbidden',component:Forbidden},
    {path:'liste-typemeuble',component:ListeTypeMeublesComponent},
    {path:'app-login',component:Login},
    {path:'register',component:RegisterComponent},
    {path:'verifEmail',component:VerifEmailComponent},
    {path:"",redirectTo:"meubles",pathMatch:"full"}
];
