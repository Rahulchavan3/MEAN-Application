import { Component, OnInit } from '@angular/core';
import { WeatherService } from '../..//services/weather.service';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: `./dashboard.component.html`
})
export class DashboardComponent implements OnInit {
  city = 'London';
  weather: any;

  constructor(private svc: WeatherService,public  auth:AuthService) {}
  ngOnInit(){ this.get(); }
getGreetingTime(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Morning';
  else if (hour < 18) return 'Afternoon';
  else return 'Evening';
}

  get(){ this.svc.getWeather(this.city).subscribe(w=>this.weather=w, err=>{ console.error(err); this.weather=null; }); }
}
