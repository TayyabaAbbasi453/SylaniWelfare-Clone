import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';


interface Appeal {
  title: string;
  description: string;
  image: string;
  link: string;
}

@Component({
  selector: 'app-live-appeals',
  imports: [CommonModule,FormsModule],
  templateUrl: './live-appeals.html',
  styleUrl: './live-appeals.css',
})

  export class LiveAppealsComponent implements OnInit, OnDestroy {
  activeIndex = 0;
  private autoplayTimer: any;

   appeals: Appeal[] = [
    {
      title: 'Welfare',
      description:
        'Support welfare initiatives that provide relief and assistance to individuals and families facing hardship. Your donation helps meet essential needs and brings hope to those who need it most.',
      image: 'images/welfare.webp',
      link: '/donate/welfare'
    },
    {
      title: 'Fitra, Fidya and Kaffara',
      description:
        'Fulfill your religious obligations through Fitra, Fidya, and Kaffara. Your contribution helps provide food and essential support to those in need, ensuring dignity for the poor while you complete these important acts of worship.',
      image: 'images/fitra.webp',
      link: '/donate/fitra-fidya-kaffara'
    },
    {
      title: 'Sadqa / Aqiqah Animal',
      description:
        'Fulfill your Sadqa or Aqiqah through the sacrifice of animals in accordance with Islamic principles. Your donation shares blessings with those in need while completing a meaningful act of worship.',
      image: 'https://saylaniwelfare.com/api/media/file/sadqa-animal-thumb.png',
      link: '/donate/sadqah-aqiqah-animal'
    },
    {
      title: 'Medical',
      description:
        'Support medical causes that provide essential healthcare, treatment, and life-saving support to those in need. Your donation helps improve health, ease suffering, and give patients hope for a better life.',
      image: 'https://saylaniwelfare.com/api/media/file/medical%20thumb.png',
      link: '/donate/childrens-hospital'
    },
    {
      title: 'Child Education Campaign',
      description:
        'Empowering the next generation by providing quality education to underprivileged children. We offer free schooling, textbooks, and uniforms, ensuring that financial barriers do not stand in the way of a child\'s dream for a brighter and more successful future.',
      image: 'https://saylaniwelfare.com/api/media/file/child-education.jpg',
      link: '/donate/childrens-education'
    }
  ];

  ngOnInit(): void {
    this.startAutoplay();
  }
 
  ngOnDestroy(): void {
    this.stopAutoplay();
  }
 
  goTo(index: number): void {
    this.activeIndex = index;
    this.resetAutoplay();
  }
 
  next(): void {
    this.activeIndex = (this.activeIndex + 1) % this.appeals.length;
    this.resetAutoplay();
  }
 
  prev(): void {
    this.activeIndex = (this.activeIndex - 1 + this.appeals.length) % this.appeals.length;
    this.resetAutoplay();
  }
 
  private startAutoplay(): void {
    this.autoplayTimer = setInterval(() => {
      this.activeIndex = (this.activeIndex + 1) % this.appeals.length;
    }, 4000);
  }
 
  private stopAutoplay(): void {
    if (this.autoplayTimer) clearInterval(this.autoplayTimer);
  }
 
  private resetAutoplay(): void {
    this.stopAutoplay();
    this.startAutoplay();
  }

}