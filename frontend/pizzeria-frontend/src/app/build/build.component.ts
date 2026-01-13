import { Component, OnInit } from '@angular/core';
import { BuildService } from '../build.service';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-build',
  templateUrl: './build.component.html',
  styleUrls: ['./build.component.css']
})
export class BuildComponent implements OnInit {

  ingredients: any[] = [];
  total = 0;

  constructor(
    private service: BuildService,
    public cartService: CartService
  ) {}

  ngOnInit() {
    this.service.getIngredients().subscribe((data: any[]) => {
      console.log("DATA:", data);
      this.ingredients = data;
      this.total = this.cartService.getIngredientTotal();
    });
  }

  toggle(item: any) {
    
    if (this.cartService.isIngredientInCart(item.id)) {
      this.cartService.removeIngredient(item);
    } else {
      this.cartService.addIngredient(item);
    }

    this.total = this.cartService.getIngredientTotal();
  }
}
