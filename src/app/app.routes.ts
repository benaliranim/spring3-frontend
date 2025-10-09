import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { AddVetement } from './add-vetement/add-vetement';
import { VetementComponent } from './vetement/vetement';
import { UpdateVetement } from './update-vetement/update-vetement';

export const routes: Routes = [
    {path:"vetement",component:VetementComponent},
    {path:"add-vetement",component:AddVetement},
    {path:"update-vetement/:id",component:UpdateVetement},
    {path:"",redirectTo:"vetement",pathMatch:"full"}
];
