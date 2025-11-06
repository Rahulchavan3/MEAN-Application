import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: `./register.component.html`
})
export class RegisterComponent {
  username=''; password='';
  constructor(private auth: AuthService, private router: Router){}
  submit(){ this.auth.register({username:this.username,password:this.password}).subscribe(()=> this.router.navigate(['/dashboard'])); }
}
