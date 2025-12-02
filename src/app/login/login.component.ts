import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email: string = '';
  password: string = '';
  errorMsg: string = '';
  userUrl='http://localhost:3000/users';
  constructor(private router: Router,private http:HttpClient) {}
    
  login() {
    if (this.email === 'siri@gmail.com' && this.password === 'siri123') {
      localStorage.setItem('isLogIn', 'true');
      // this.router.navigate(['/addproducts']);
      this.router.navigate(['/home']);
    } else {
      this.errorMsg = 'Invalid email or password';
    }
  // }
  // login(){
  //   this.http.get<any>('userUrl').subscribe(users=>{
  //     const user=users.find((u:any) =>
  //       user.email===this.email && u.password ===this.password
  //   );
  //   if(user){
  //     localStorage.setItem('isLogIn','true')
  //     localStorage.
  //   }
  //   })
  }
}
