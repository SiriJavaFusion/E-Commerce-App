// import { Injectable } from '@angular/core';
// import{HttpClient}from '@angular/common/http'
// // import { Observable } from 'rxjs';


// export interface Product {
//   // id: number;
//   name: string;
//   price: number;
//   category: string;
//   image?: string;
//   description?: string;
// }


// @Injectable({
//   providedIn: 'root'
// })
// export class ProductserviceService {
// //  private products: Product[] = [];
//   constructor(public http:HttpClient) { }

//   addProducts(product:any)
// {
//   //  product.id = this.products.length + 1;
//   //   this.products.push(product);
// return this.http.post("http://localhost:3000/products",product);
// }

// getProducts(){
//   return this.http.get<{ products: Product[] }>("http://localhost:3000/products")
// }
// }

import { Injectable } from '@angular/core';
import { Product } from './models/product';
import { Observable, of } from 'rxjs';
import{HttpClient}from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProductserviceService {
private apiUrl = 'http://localhost:3000/products';

  constructor( private http:HttpClient) {}


  addProducts(product: Product): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, product);
  }

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

}


