import { createComponent, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AddproductsComponent } from './addproducts/addproducts.component';
import{ProductsComponent}from './products/products.component';
import{CartComponent}from './cart/cart.component';
import { LoginComponent } from './login/login.component';
import { AuthGuard } from './auth.guard';
import { LogoutComponent } from './logout/logout.component';
import { ContactComponent } from './contact/contact.component';
import { AboutComponent } from './about/about.component';

const routes: Routes = [
  {path:'home',component:HomeComponent ,canActivate:[AuthGuard]},
  {path:'addproducts',component:AddproductsComponent ,canActivate:[AuthGuard]},
  {path:'products',component:ProductsComponent ,canActivate:[AuthGuard]},
  {path:'cart',component:CartComponent ,canActivate:[AuthGuard]},
  {path:'login',component:LoginComponent},
  {path:'',redirectTo:'login',pathMatch:'full'},
  {path:'logout',component:LogoutComponent},
  {path:'contact',component:ContactComponent},
  {path:'about',component:AboutComponent},
  {path:'logout',component:LogoutComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
