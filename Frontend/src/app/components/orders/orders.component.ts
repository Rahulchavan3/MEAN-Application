import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html'
})
export class OrdersComponent implements OnInit {
  products: any[] = [];
  selected: string[] = [];
  orders: any[] = [];
  filteredOrders: any[] = [];
  filter: 'last3' | 'today' | 'all' = 'last3';

  constructor(private pSvc: ProductService, private oSvc: OrderService) {}

  ngOnInit() {
    this.pSvc.getAll().subscribe(p => this.products = p);
    this.loadOrders();
  }

  loadOrders() {
    this.oSvc.getAll().subscribe(o => {
      this.orders = o.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      this.applyFilter();
    });
  }

  getTotal(): number {
    return this.products
      .filter(p => this.selected.includes(p._id))
      .reduce((sum, p) => sum + (p.price || 0), 0);
  }

  toggle(id: string) {
    const i = this.selected.indexOf(id);
    if (i >= 0) this.selected.splice(i, 1);
    else this.selected.push(id);
  }

  create() {
    if (!this.selected.length) return;

    this.oSvc.create({ productIds: this.selected }).subscribe(o => {
      this.orders.unshift(o); // add new order at top
      this.selected = [];
      this.applyFilter();
    });
  }

  remove(id: string) {
    this.oSvc.delete(id).subscribe(() => {
      this.orders = this.orders.filter(x => x._id !== id);
      this.applyFilter();
    });
  }

  setFilter(f: 'last3' | 'today' | 'all') {
    this.filter = f;
    this.applyFilter();
  }

  applyFilter() {
    const now = new Date();
    if (this.filter === 'last3') {
      this.filteredOrders = this.orders.slice(0, 3);
    } else if (this.filter === 'today') {
      this.filteredOrders = this.orders.filter(o => {
        const d = new Date(o.createdAt);
        return d.toDateString() === now.toDateString();
      });
    } else {
      this.filteredOrders = [...this.orders];
    }
  }
}
