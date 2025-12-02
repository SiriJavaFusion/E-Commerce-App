import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent {
 name = '';
  email = '';
  password = '';
  msg = '';

  constructor(private http: HttpClient, private router: Router) {}

  register() {
    const user = {
      name: this.name,
      email: this.email,
      password: this.password,
      role: 'user'
    };

    this.http.post('http://localhost:3000/users', user).subscribe(() => {
      this.msg = 'Registration Successful!';

      setTimeout(() => {
        this.router.navigate(['/login']);
      }, 2000);
    });
  }
}
