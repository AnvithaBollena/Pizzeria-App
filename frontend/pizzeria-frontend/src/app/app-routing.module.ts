import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PizzeriaComponent } from './pizzeria/pizzeria.component';
import { OrderComponent } from './order/order.component';
import { BuildComponent } from './build/build.component';
import { CartComponent } from './cart/cart.component';

const routes: Routes = [
  {path: '', component: PizzeriaComponent},
  { path: 'pizzeria', component: PizzeriaComponent },
  { path: 'order', component: OrderComponent },
  { path: 'build', component: BuildComponent },
  { path: 'cart', component: CartComponent },
  { path: '**' , redirectTo: ''}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}