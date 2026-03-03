import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Jardin } from '../jardin';

@Injectable({
  providedIn: 'root'
})
export class JardinService {

  private apiUrl = 'http://localhost:3000/jardins';

  constructor(private http: HttpClient) {}

  getJardins(): Observable<Jardin[]> {
    return this.http.get<Jardin[]>(this.apiUrl);
  }

  getJardinById(id: string): Observable<Jardin> {
    return this.http.get<Jardin>(`${this.apiUrl}/${id}`);
  }

  createJardin(jardin: Jardin): Observable<Jardin> {
    return this.http.post<Jardin>(this.apiUrl, jardin);
  }

  updateJardin(jardin: Jardin): Observable<Jardin> {
    return this.http.put<Jardin>(`${this.apiUrl}/${jardin.id}`, jardin);
  }

  deleteJardin(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}