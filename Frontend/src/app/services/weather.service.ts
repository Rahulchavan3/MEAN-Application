import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private base = `${environment.apiUrl}/external`;
  constructor(private http: HttpClient) {}

  getWeather(city: string) { return this.http.get<any>(`${this.base}?city=${encodeURIComponent(city)}`); }
}
