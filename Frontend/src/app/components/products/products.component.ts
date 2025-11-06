import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-products',
  templateUrl: `./products.component.html`
})
export class ProductsComponent implements OnInit {
  list: any[] = [];
  constructor(private svc: ProductService) {}
  ngOnInit() { this.load(); }
  load(){ this.svc.getAll().subscribe(l => this.list = l); }
  del(id: string){ this.svc.delete(id).subscribe(()=>this.load()); }
}
