import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
interface Blog {
  title: string;
  excerpt: string;
  image: string;
  category: string;
  date: string;
  author: string;
  link: string;
}

@Component({
  selector: 'app-blogs',
  imports: [CommonModule],
  templateUrl: './blogs.html',
  styleUrl: './blogs.css',
})
export class Blogs {
 blogs: Blog[] = [
  {
    title: 'Support Gaza This Eid ul Adha with your Qurbani',
    excerpt: 'Eid ul Adha embodies sacrifice, compassion, and unity amongst Muslims around the world.',
    image: 'images/blog-1.png',
    category: 'Blog',
    date: 'June 5, 2026',
    author: 'Admin',
    link: '/blogs/support-gaza-qurbani'
  },
  {
    title: 'Best Qurbani Animal Sadaqah and Charity Donations',
    excerpt: 'Eid ul Adha embodies sacrifice, compassion, and generosity, emphasizing the value of Islam.',
    image: 'images/blog-2.webp',
    category: 'Blog',
    date: 'May 28, 2026',
    author: 'Admin',
    link: '/blogs/qurbani-animal-sadaqah'
  },
  {
    title: 'Islamic Guidelines for Camel,Goat, & Sheep Qurbani',
    excerpt: 'Learn the islamic guidelines for camel,goat & sheep Qurbani including halal.',
    image: 'images/blog-3.webp',
    category: 'Blog',
    date: 'May 15, 2026',
    author: 'Admin',
    link: '/blogs/free-medical-camp-sindh'
  },
  {
    title: 'Affordtable Bakra Qurbani Options for Overseas Pakistan',
    excerpt:'looking for affordtable bakra qurabni online?Donate bakra online easy with sylani',
    image: 'images/blog-4.webp',
    category: 'Blog',
    date: 'May 10, 2026',
    author: 'Admin',
    link: '/blogs/it-education-program'
  },
];
}