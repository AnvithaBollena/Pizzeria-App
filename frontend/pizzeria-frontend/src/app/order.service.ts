import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private api = 'http://localhost:3000/api/pizzas';

  constructor(private http: HttpClient) {}

  getPizzas() {
    return this.http.get<any[]>(this.api);
  }
}
