import { Component, OnInit } from '@angular/core';
import { Cartitem } from '../models/cartitem';
import { CartserviceService } from '../cartservice.service';


@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {

  cart: Cartitem[] = [];
  totalAmount: number = 0;

  constructor(private cartService: CartserviceService) {}

  ngOnInit(): void {
    this.cartService.getCart().subscribe(res => {
      this.cart = res;
      this.calculateTotal();
    });
  }
  
  
  
  increaseQty(item: Cartitem) {
    item.quantity++;
    this.calculateTotal();
  }

  
  decreaseQty(item: Cartitem) {
    if (item.quantity > 1) {
      item.quantity--;
      this.calculateTotal();
    }
  }

  removeItem(item: Cartitem) {
    this.cart = this.cart.filter(c => c.id !== item.id);
    this.calculateTotal();
  }


  clearCart() {
    this.cart = [];
    this.totalAmount = 0;
  }

  calculateTotal() {
    this.totalAmount = this.cart.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);
  }
}
