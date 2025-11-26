import { Injectable } from '@angular/core';
import { Vetement } from '../model/vetement.model';
import { Collection } from '../model/collection.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CollectionWrapper } from '../model/CollectionWrapped.model';
import { Auth } from './auth';

const httpOptions = {
  headers: new HttpHeaders( {'Content-Type': 'application/json'} )
};

@Injectable({
  providedIn: 'root',
})
export class VetementService {
  vetements!: Vetement[]; //un tableau de vetement
  vetement!: Vetement;
  collections!: Collection[];

  apiURL: string = 'http://localhost:8080/vetement/api';
  apiURLCol: string = 'http://localhost:8080/vetement/col';

  constructor(private http: HttpClient,
              private authService : Auth) {}

  listevetements(): Observable<Vetement[]> {
   /*  let jwt = this.authService.getToken();
    jwt = "Bearer "+jwt;
    let httpHeaders = new HttpHeaders({"Authorization":jwt}) */
    return this.http.get<Vetement[]>(this.apiURL+"/all");
  }

  ajoutervetement(vete: Vetement): Observable<Vetement> {
    /* let jwt = this.authService.getToken();
    jwt = "Bearer "+jwt;
    let httpHeaders = new HttpHeaders({"Authorization":jwt}) */
    return this.http.post<Vetement>(this.apiURL+"/addvet", vete, httpOptions);
  }

  supprimervetement(id: number) {
    const url = `${this.apiURL}/delvet/${id}`;
    /* let jwt = this.authService.getToken();
    jwt = "Bearer "+jwt;
    let httpHeaders = new HttpHeaders({"Authorization":jwt}) */
    return this.http.delete(url,httpOptions);
  }

  consultervetement(id: number): Observable<Vetement> {
    const url = `${this.apiURL}/${id}`;
    /* console.log(url);
    let jwt = this.authService.getToken();
    jwt = "Bearer "+jwt;
    let httpHeaders = new HttpHeaders({"Authorization":jwt}) */
    return this.http.get<Vetement>(url);
  }

  updatevetement(v: Vetement): Observable<Vetement> {
    /* console.log(v.collection);
    let jwt = this.authService.getToken();
    jwt = "Bearer "+jwt;
    let httpHeaders = new HttpHeaders({"Authorization":jwt}) */
    return this.http.put<Vetement>(this.apiURL+"/updatevet", v,httpOptions);
  }

 

  listeCollection(): Observable<CollectionWrapper> {
    /* let jwt = this.authService.getToken();
    jwt = "Bearer "+jwt;
    let httpHeaders = new HttpHeaders({"Authorization":jwt}) */
    return this.http.get<CollectionWrapper>(this.apiURLCol);
  }

  consulterCollection(id: number): Collection {
    return this.collections.find((col) => col.idCol == id)!;
  }

  rechercherParCollection(idCol: number): Observable<Vetement[]> {
    const url = `${this.apiURL}/vetcol/${idCol}`;
    return this.http.get<Vetement[]>(url);
  }

  rechercherParNom(nom: string): Observable<Vetement[]> {
    const url = `${this.apiURL}/vetsByName/${nom}`;
    return this.http.get<Vetement[]>(url);
  }

  ajouterCollection(col: Collection): Observable<Collection> {
    return this.http.post<Collection>(this.apiURLCol, col, httpOptions);
  }
  // Ajoutez cette méthode dans votre service
  updateCollection(col: Collection): Observable<Collection> {
    // ✅ CHANGEZ SEULEMENT CETTE LIGNE :
    return this.http.post<Collection>(this.apiURLCol, col, httpOptions);
  }
}