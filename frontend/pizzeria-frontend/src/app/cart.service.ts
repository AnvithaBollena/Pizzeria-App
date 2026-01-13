import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CartService {

  pizzas: any[] = [];
  ingredients: any[] = [];

  private cartCountSubject = new BehaviorSubject<number>(0);
  cartCount$ = this.cartCountSubject.asObservable();

  private updateCartCount() {
    const count = this.pizzas.reduce((sum, p) => sum + p.qty, 0);
    this.cartCountSubject.next(count);
  }


  addPizza(pizza: any) {
    const found = this.pizzas.find(p => p.id === pizza.id);
    if (found) {
      found.qty++;
    } else {
      this.pizzas.push({ ...pizza, qty: 1 });
    }
    this.updateCartCount();
  }

  removePizza(pizza: any) {
    this.pizzas = this.pizzas.filter(p => p.id !== pizza.id);
    this.updateCartCount();
  }

  increaseQty(pizza: any) {
    pizza.qty++;
    this.updateCartCount();
  }

  decreaseQty(pizza: any) {
    if (pizza.qty > 1) {
      pizza.qty--;
      this.updateCartCount();
    }
  }
  
  isPizzaInCart(id: any): boolean {
    return this.pizzas.some(p => p.id === id || p._id === id);
  }


  addIngredient(ing: any) {
    const found = this.ingredients.find(i => i.id === ing.id);
    if (!found) {
      this.ingredients.push({ ...ing, qty: 1 }); 
    }
  }

  removeIngredient(ing: any) {
    this.ingredients = this.ingredients.filter(i => i.id !== ing.id);
  }


  getPizzaTotal(): number {
    return this.pizzas.reduce(
      (sum, p) => sum + (p.price * p.qty),
      0
    );
  }

  getIngredientTotal(): number {
    return this.ingredients.reduce(
      (sum, i) => sum + (i.price * (i.qty || 1)),
      0
    );
  }
  isIngredientInCart(id: any): boolean {
    return this.ingredients.some(i => i.id === id);
  }

  getGrandTotal(): number {
    return this.getPizzaTotal() + this.getIngredientTotal();
  }

  getPizzas() {
    return this.pizzas;
  }

  getIngredients() {
    return this.ingredients;
  }


  clearCart() {
    this.pizzas = [];
    this.ingredients = [];
    this.cartCountSubject.next(0);
  }
}

