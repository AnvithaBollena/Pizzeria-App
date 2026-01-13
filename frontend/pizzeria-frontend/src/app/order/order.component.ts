import { Component, OnInit } from '@angular/core';
import { OrderService } from '../order.service';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.css']
})
export class OrderComponent implements OnInit {

  pizzas: any[] = [];

  constructor(
    private service: OrderService,
    public cartService: CartService
  ) {}

  ngOnInit(): void {
  this.service.getPizzas().subscribe((data: any[]) => {
    this.pizzas = data.map((p: any) => ({
      ...p,
      added: this.cartService.isPizzaInCart(p.id || p._id)
    }));
  });
}


  isVeg(pizza: any): boolean {
    return pizza.type === 'veg';
  }

  toggleCart(pizza: any) {
    if (!pizza.added) {
      this.cartService.addPizza(pizza);
    } else {
      this.cartService.removePizza(pizza);
    }
    pizza.added = !pizza.added;
  }
}
