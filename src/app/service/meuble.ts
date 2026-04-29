import { Injectable } from '@angular/core';
import { Meuble } from '../model/meuble.model';
import { TypeMeuble } from '../model/typemeuble.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { TypeMeubleWrapper } from '../model/typemeubleWrapped.model';
import { Auth } from './auth';

const httpOptions = {
  headers: new HttpHeaders( {'Content-Type': 'application/json'} )
};

@Injectable({
  providedIn: 'root',
})
export class MeubleService {
 // Meubles!: Meuble[]; //un tableau de Meuble
  Meuble!: Meuble;
  TypeMeubles!: TypeMeuble[];

  apiURL: string = 'http://localhost:8080/Meuble/api';
  apiURLCol: string = 'http://localhost:8080/Meuble/api/col';

  constructor(private http: HttpClient,
              ) {}

  listeMeubles(): Observable<Meuble[]> {
   /*  let jwt = this.authService.getToken();
    jwt = "Bearer "+jwt;
    let httpHeaders = new HttpHeaders({"Authorization":jwt}) */
    return this.http.get<Meuble[]>(this.apiURL+"/all");
  }

  ajouterMeuble(vete: Meuble): Observable<Meuble> {
    /* let jwt = this.authService.getToken();
    jwt = "Bearer "+jwt;
    let httpHeaders = new HttpHeaders({"Authorization":jwt}) */
    return this.http.post<Meuble>(this.apiURL+"/addmeuble", vete, httpOptions);
  }

  supprimerMeuble(id: number) {
    const url = `${this.apiURL}/delmeuble/${id}`;
    /* let jwt = this.authService.getToken();
    jwt = "Bearer "+jwt;
    let httpHeaders = new HttpHeaders({"Authorization":jwt}) */
    return this.http.delete(url,httpOptions);
  }

  consulterMeuble(id: number): Observable<Meuble> {
    const url = `${this.apiURL}/${id}`;
    /* console.log(url);
    let jwt = this.authService.getToken();
    jwt = "Bearer "+jwt;
    let httpHeaders = new HttpHeaders({"Authorization":jwt}) */
    return this.http.get<Meuble>(url);
  }

  updateMeuble(v: Meuble): Observable<Meuble> {
    /* console.log(v.TypeMeuble);
    let jwt = this.authService.getToken();
    jwt = "Bearer "+jwt;
    let httpHeaders = new HttpHeaders({"Authorization":jwt}) */
    return this.http.put<Meuble>(this.apiURL+"/updatemeuble", v,httpOptions);
  }

 

  listeTypeMeuble(): Observable<TypeMeuble[]> {
    return this.http.get<TypeMeuble[]>(this.apiURLCol);
  }

  consulterTypeMeuble(id: number): TypeMeuble {
    return this.TypeMeubles.find((col) => col.idTypeMeuble == id)!;
  }

  rechercherParTypeMeuble(idTypeMeuble: number): Observable<Meuble[]> {
    const url = `${this.apiURL}/meubletype/${idTypeMeuble}`;
    return this.http.get<Meuble[]>(url);
  }

  rechercherParNom(nom: string): Observable<Meuble[]> {
    const url = `${this.apiURL}/meublesByName/${nom}`;
    return this.http.get<Meuble[]>(url);
  }

  ajouterTypeMeuble(col: TypeMeuble): Observable<TypeMeuble> {
    return this.http.post<TypeMeuble>(this.apiURLCol, col, httpOptions);
  }
  // Ajoutez cette méthode dans votre service
  updateTypeMeuble(col: TypeMeuble): Observable<TypeMeuble> {
    // ✅ CHANGEZ SEULEMENT CETTE LIGNE :
    return this.http.post<TypeMeuble>(this.apiURLCol, col, httpOptions);
  }
}
