import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { AddvetementComponent } from './add-vetement/add-vetement';
import { VetementComponent } from './vetement/vetement';
import { Updatevetement} from './update-vetement/update-vetement';

export const routes: Routes = [
    {path:"vetement",component:VetementComponent},
    {path:"add-vetement",component:AddvetementComponent},
    {path:"update-vetement/:id",component:Updatevetement},
    {path:"",redirectTo:"vetement",pathMatch:"full"}
];
