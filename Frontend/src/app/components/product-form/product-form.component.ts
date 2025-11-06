import { Component } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-form',
  templateUrl: `./product-form.component.html`
})
export class ProductFormComponent {
  name = ''; price: number = 0; desc = '';
  constructor(private svc: ProductService, private router: Router) {}
  submit(){
    this.svc.create({ name: this.name, price: Number(this.price), description: this.desc }).subscribe(()=>{
      this.router.navigate(['/products']);
    });
  }
}
