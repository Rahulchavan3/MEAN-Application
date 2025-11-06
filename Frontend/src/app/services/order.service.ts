import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private base = `${environment.apiUrl}/orders`;
  constructor(private http: HttpClient) {}

  create(order: any) { return this.http.post(this.base, order); }
  getById(id: string) { return this.http.get(`${this.base}/${id}`); }
  update(id: string, order: any) { return this.http.put(`${this.base}/${id}`, order); }
  delete(id: string) { return this.http.delete(`${this.base}/${id}`); }
  getAll() { return this.http.get<any[]>(this.base); }
}
