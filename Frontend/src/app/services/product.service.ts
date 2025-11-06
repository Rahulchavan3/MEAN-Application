import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private base = `${environment.apiUrl}/products`;
  constructor(private http: HttpClient) {}

  getAll() { return this.http.get<any[]>(this.base); }
  getById(id: string) { return this.http.get<any>(`${this.base}/${id}`); }
  create(p: any) { return this.http.post<any>(this.base, p); }
  update(id: string, p: any) { return this.http.put<any>(`${this.base}/${id}`, p); }
  delete(id: string) { return this.http.delete(`${this.base}/${id}`); }
}
