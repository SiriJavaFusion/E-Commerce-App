import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  constructor(public router:Router){}
menu=false;
toggleMenu(){
  this.menu=!this.menu;
}
logout(){
  localStorage.removeItem('isLoggedIn');
  this.router.navigate(['/login']);
}
}
