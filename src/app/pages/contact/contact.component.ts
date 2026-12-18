import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  private readonly toEmail = 'essmairia.kaled@gmail.com';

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
  fallback = false;

  submitForm(): void {
    this.submitting = true;
    this.submitted = false;
    this.fallback = false;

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
        this.openEmailFallback();
        this.fallback = true;
      })
      .finally(() => {
        this.submitting = false;
      });
  }

  /** If the Netlify Forms submission fails, open a pre-filled Gmail compose window instead. */
  private openEmailFallback(): void {
    const body = [
      `Name: ${this.form.name}`,
      `Email: ${this.form.email}`,
      '',
      this.form.message
    ].join('\n');

    const url =
      'https://mail.google.com/mail/?view=cm&fs=1' +
      `&to=${encodeURIComponent(this.toEmail)}` +
      `&su=${encodeURIComponent(this.form.subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.open(url, '_blank', 'noopener');
  }
}
