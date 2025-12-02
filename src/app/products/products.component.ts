// import { Component, OnInit } from '@angular/core';
// import { CartserviceService } from '../cartservice.service';
// import { Product } from '../models/product';

// @Component({
//   selector: 'app-products',
//   templateUrl: './products.component.html',
//   styleUrls: ['./products.component.css']
// })
// export class ProductsComponent implements OnInit {

//   products: Product[] = [
//     { id: 1, name: 'Gold Ring', price: 10000, image: '../../assets/images/ring.jpeg', category: 'Ring' },
//     { id: 2, name: 'Silver Necklace', price: 5000, image: '../../assets/images/silver necklace.jpeg', category: 'Necklace' },
//     { id: 3, name: 'Diamond Earrings', price: 20000, image: '../../assets/images/diamond ring.jpeg', category: 'Earrings' },
//     { id: 4, name: 'Gold Bangles', price: 15000, image: '../../assets/images/bang2.jpeg', category: 'Bangles' },
//     { id: 5, name: 'Gold Necklace', price: 5000, image: '../../assets/images/neckless.jpeg', category: 'Necklace' },
//     { id: 6, name: 'Gold Earrings', price: 5000, image: '../../assets/images/earrings.jpeg', category: 'Earrings' },
//     { id: 7, name: 'Gold Bracelet', price: 50000, image: '../../assets/images/bracelet.jpeg', category: 'Bracelet' },
//     { id: 8, name: 'Gold Ring', price: 45000, image: '../../assets/images/ring.jpeg', category: 'Ring' },
//     { id: 9, name: 'Gold Earrings', price: 45000, image: '../../assets/images/er2.jpeg', category: 'Earrings' },
//     { id: 10, name: 'Gold Bangles', price: 45000, image: '../../assets/images/bangle.jpeg', category: 'Bangles' },
//     { id: 11, name: 'Platinum Bracelet', price: 45000, image: '../../assets/images/platinum bracelet.jpeg', category: 'Bracelet' },
//     { id: 12, name: 'Gold Necklace', price: 45000, image: '../../assets/images/neck3.jpeg', category: 'Necklace' }
//   ];

//   constructor(private cartService: CartserviceService) {}

//   ngOnInit(): void {}

//   addToCart(product: Product) {
//     this.cartService.addToCart(product);
//     alert(`${product.name} added to cart!`);
//   }
// }


import { Component, OnInit } from '@angular/core';
import { CartserviceService } from '../cartservice.service';
import { ProductserviceService } from '../productservice.service';
import { Product } from '../models/product';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {

  products: Product[] = [];

  constructor(
    private cartService: CartserviceService,
    private productService: ProductserviceService
  ) {}

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts() {
    this.productService.getProducts().subscribe((res: Product[]) => {
      this.products = res;
    }, err => {
      console.error("Error fetching products:", err);
    });
  }

  // addToCart(product: Product) {
  //   this.cartService.addToCart(product);
  //   alert(`${product.name} added to cart!`);
  // }
  addToCart(product: Product) {
  this.cartService.addToCart(product).subscribe(() => {
    alert('Product added to cart');
  });
}

}



