import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  form = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  /** Honeypot field: real users never fill this in, bots often do. */
  botField = '';

  submitting = false;
  submitted = false;
  submitError = false;

  submitForm(): void {
    this.submitting = true;
    this.submitted = false;
    this.submitError = false;

    const data: Record<string, string> = {
      'form-name': 'contact',
      'bot-field': this.botField,
      ...this.form
    };

    const body = Object.keys(data)
      .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
      .join('&');

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body
    })
      .then(response => {
        if (!response.ok) {
          throw new Error(`Form submission failed with status ${response.status}`);
        }
        this.submitted = true;
        this.form = { name: '', email: '', subject: '', message: '' };
      })
      .catch(() => {
        this.submitError = true;
      })
      .finally(() => {
        this.submitting = false;
      });
  }
}
