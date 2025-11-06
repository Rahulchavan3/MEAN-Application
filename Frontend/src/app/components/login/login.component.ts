import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: `./login.component.html`
})
export class LoginComponent {
  username=''; password='';
  constructor(private auth: AuthService, private router: Router){}
  submit(){ this.auth.login({username:this.username,password:this.password}).subscribe(()=> this.router.navigate(['/dashboard'])); }
}
