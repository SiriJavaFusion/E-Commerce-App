// import { Component } from '@angular/core';
// import { FormBuilder } from '@angular/forms';
// import { ProductserviceService } from '../productservice.service';

// @Component({
//   selector: 'app-addproducts',
//   templateUrl: './addproducts.component.html',
//   styleUrls: ['./addproducts.component.css']
// })
// export class AddproductsComponent {

//   constructor(public p:FormBuilder,
//     public service:ProductserviceService){}

//   form=this.p.group({
//     name:[''],
//     price:[''],
//     category:[''],
//     image:[''],
//     description:['']
//   })

//   addProducts(){
//     this.service.addProducts(this.form.value).subscribe({});
//     this.form.reset();
//     console.log(this.form.value)
//   }

// }


import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ProductserviceService } from '../productservice.service';
import { Product } from '../models/product';

@Component({
  selector: 'app-addproducts',
  templateUrl: './addproducts.component.html',
  styleUrls: ['./addproducts.component.css']
})
export class AddproductsComponent {

  constructor(private fb: FormBuilder, private service: ProductserviceService) {}

  form = this.fb.group({
    name: ['', Validators.required],
    price: ['', Validators.required],
    category: ['', Validators.required],
    image: [''],
    description: ['']
  });

  addProducts() {
    if (this.form.valid) {
      const product: Product = {
        name: this.form.value.name || '',            // <-- ensure string
        price: Number(this.form.value.price) || 0,   // <-- ensure number
        category: this.form.value.category || '',
        image: this.form.value.image || '',
        description: this.form.value.description || ''
      };

      this.service.addProducts(product).subscribe((res: Product) => {
        alert(`${res.name} added successfully!`);
        this.form.reset();
      });
    } else {
      alert("Please fill all required fields!");
    }
  }
}
