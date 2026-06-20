import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-footer',
  imports: [CommonModule,FormsModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
   email = '';
  subscribed = false;
 
  pages = [
    { label: 'Home',                link: '/' },
    { label: 'About',               link: '/about' },
    { label: 'Media',               link: '/media' },
    { label: 'Contact Us',          link: '/contact' },
    { label: 'Bank Details',        link: '/bank-details' },
    { label: 'Donor Login Account', link: '/donor-login' },
  ];
 
  donationCategories = [
    { label: 'Sadqa e Jariah',      link: '/donate/sadqa-e-jariah' },
    { label: 'Sadqa / Aqiqah Animal', link: '/donate/sadqah-aqiqah-animal' },
    { label: 'Food Donation',       link: '/donate/food' },
    { label: 'Education',           link: '/donate/education' },
    { label: 'Medical & Healthcare', link: '/donate/medical' },
  ];
 
  subscribe(): void {
    if (this.email && this.email.includes('@')) {
      this.subscribed = true;
      this.email = '';
      setTimeout(() => (this.subscribed = false), 4000);
    }
  }
}
