import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { AppComponent } from './app.component';
import { PizzeriaComponent } from './pizzeria/pizzeria.component';
import { OrderComponent } from './order/order.component';
import { BuildComponent } from './build/build.component';
import { CartComponent } from './cart/cart.component';
import { CartService } from './cart.service';

const routes: Routes = [
  { path: 'order', component: OrderComponent },
  { path: 'build', component: BuildComponent },
  { path: 'cart', component: CartComponent },
  { path: 'pizzeria', component: PizzeriaComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  declarations: [
    AppComponent,
    PizzeriaComponent,
    OrderComponent,
    BuildComponent,
    CartComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    RouterModule.forRoot(routes),
    HttpClientModule
  ],
  providers: [CartService],
  bootstrap: [AppComponent]
})
export class AppModule { }