import { Component } from '@angular/core';
import { CartService } from './cart.service';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title='pizzeria-app';

  cartCount = 0; 

  constructor(private cartService: CartService) {} 

  ngOnInit(): void {

    this.cartService.cartCount$.subscribe(count => {
      this.cartCount = count;
    });
  }
}
