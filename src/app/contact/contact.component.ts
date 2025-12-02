import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
name = '';
  email = '';
  message = '';
  successMsg = '';

  submitForm() {
    this.successMsg = 'Thank you! Your message has been sent.';
    this.name = '';
    this.email = '';
    this.message = '';

    setTimeout(() => {
      this.successMsg = '';
    }, 3000);
  }
}
