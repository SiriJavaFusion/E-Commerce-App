import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from './models/product';
import { Cartitem } from './models/cartitem';

@Injectable({
  providedIn: 'root'
})
export class CartserviceService {

  private apiUrl = 'http://localhost:3000/cart'; // JSON server URL

  constructor(private http: HttpClient) { }

  // Get all cart items
  getCart(): Observable<Cartitem[]> {
    return this.http.get<Cartitem[]>(this.apiUrl);
  }

  // Add product to cart
  addToCart(product: Product): Observable<Cartitem> {
    const item: Cartitem = { ...product, quantity: 1 };

    // Check if product already exists in cart
    return new Observable<Cartitem>(observer => {
      this.getCart().subscribe(cartItems => {
        const existing = cartItems.find(i => i.id === product.id);
        if (existing) {
          // If exists, update quantity
          existing.quantity += 1;
          this.http.put<Cartitem>(`${this.apiUrl}/${existing.id}`, existing).subscribe(updatedItem => {
            observer.next(updatedItem);
            observer.complete();
          });
        } else {
          // If not, add new item
          this.http.post<Cartitem>(this.apiUrl, item).subscribe(newItem => {
            observer.next(newItem);
            observer.complete();
          });
        }
      });
    });
  }

  // Remove a single item
  removeItem(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  // Clear the entire cart
  clearCart(): Observable<any> {
    return new Observable(observer => {
      this.getCart().subscribe(cartItems => {
        const requests = cartItems.map(item =>
          this.http.delete(`${this.apiUrl}/${item.id}`)
        );
        // Execute all deletions
        let completed = 0;
        requests.forEach(req => {
          req.subscribe(() => {
            completed++;
            if (completed === requests.length) {
              observer.next(true);
              observer.complete();
            }
          });
        });
      });
    });
  }

  // Get total price
  getTotal(): Observable<number> {
    return new Observable(observer => {
      this.getCart().subscribe(cartItems => {
        const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        observer.next(total);
        observer.complete();
      });
    });
  }
}
