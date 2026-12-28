import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Organizer } from '../model/organizer';

@Injectable({
  providedIn: 'root',
})
export class OrganizerService {
  urlbackend:string="http://localhost:8081/api/organizers";
  //service pour ce connectee au backend pour recuperer les organisateurs
  //HttpClient:service pour faire des requetes HTTP
  constructor(private http: HttpClient) {}//methode1
 //private http: inject(HttpClient);//methode implemente dans angulare (methode2)
 getAll(){
    return this.http.get<Organizer[]>(this.urlbackend);//send http  request to the backend with the http methode get to the backend side 
 }
 deleteOrganizer(id:number){
  return this.http.delete(this.urlbackend+`/${id}`);//send http  request to the backend with the http methode delete to the backend side 
 }
 getOrganizerById(id:number){
  return this.http.get(this.urlbackend+`/${id}`);
  //send http  request to the backend with the http methode get to the backend side 
 }
 addOrganizerById(organizer:Organizer){
  return this.http.post(this.urlbackend,organizer);//send http  request to the backend with the http methode get to the backend side 
 }
  updateOrganizerById(organizer:Organizer){
  return this.http.put(this.urlbackend+`/${organizer.id}`,organizer);//send http  request to the backend with the http methode get to the backend side 
 }
}
