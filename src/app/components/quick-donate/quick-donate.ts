import { CommonModule } from '@angular/common';
// import { Component } from '@angular/core';
import { Component, OnInit, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface DonateCard {
  id: number;
  title: string;
  description: string;
  image: string;
  badge: string;
  badgeColor: string;
  category: string;
  link: string;
}
 
interface Category {
  key: string;
  label: string;
}

@Component({
  selector: 'app-quick-donate',
  imports: [CommonModule],
  templateUrl: './quick-donate.html',
  styleUrl: './quick-donate.css',
})
export class QuickDonate implements OnInit {
  activeCategory: string = 'general';
  currentIndex: number = 0;
  cardsPerView: number = 2;
  slideWidth: number = 0;
 
  categories: Category[] = [
    { key: 'general', label: 'General' },
    { key: 'daily-food', label: 'Daily Food' },
    { key: 'medical', label: 'Medical' },
    { key: 'welfare', label: 'Welfare' },
    { key: 'education', label: 'Education' },
  ];
 
  allCards: DonateCard[] = [
    {
      id: 1,
      title: 'Sadqa / Aqiqah Animal',
      description: 'Fulfill your Sadqa or Aqiqah through the sacrifice of animals in accordance with Islamic principles.',
      image: 'https://saylaniwelfare.com/api/media/file/sadqa-animal-cover.png',
      badge: 'SADQA',
      badgeColor: '#8dc63f',
      category: 'general',
      link: '/donate/sadqah-aqiqah-animal'
    },
    {
      id: 2,
      title: 'Fitra, Fidya & Kaffara',
      description: 'Fulfill your religious obligations through Fitra, Fidya, and Kaffara.',
      image: 'https://saylaniwelfare.com/api/media/file/fitra-fidya-kaffara-cover.png',
      badge: 'RAMZAN',
      badgeColor: '#8dc63f',
      category: 'general',
      link: '/donate/fitra-fidya-kaffara'
    },
    {
      id: 3,
      title: 'IT Education',
      description: 'Transforming Pakistan\'s future through technology education and innovation.',
      image: 'https://saylaniwelfare.com/api/media/file/it-park-cover.jpeg',
      badge: 'EDUCATION',
      badgeColor: '#2196f3',
      category: 'education',
      link: '/donate/it-education'
    },
    {
      id: 4,
      title: 'Flood Relief Fund',
      description: 'Help flood victims with emergency relief and essential support.',
      image: 'https://saylaniwelfare.com/api/media/file/flood-relief-cover.png',
      badge: 'URGENT',
      badgeColor: '#e53935',
      category: 'welfare',
      link: '/donate/flood-relief'
    },
    {
      id: 5,
      title: 'Saylani Children Hospital',
      description: 'Support free healthcare for children across Pakistan.',
      image: 'https://saylaniwelfare.com/api/media/file/children hospital cover.png',
      badge: 'MEDICAL',
      badgeColor: '#00897b',
      category: 'medical',
      link: '/donate/childrens-hospital'
    },
    {
      id: 6,
      title: 'Thalassemia Patients',
      description: 'Support free healthcare for Thalassemia Patients in need.',
      image: 'https://saylaniwelfare.com/api/media/file/sponsor-thallassemia-patient.png',
      badge: 'MEDICAL',
      badgeColor: '#00897b',
      category: 'medical',
      link: '/donate/thalassemia-patients'
    },
    {
      id: 7,
      title: 'Food',
      description: 'Sponsor free meals for the needy across Pakistan.',
      image: 'https://saylaniwelfare.com/api/media/file/Food-cover.jpg',
      badge: 'DAILY FOOD',
      badgeColor: '#fb8c00',
      category: 'daily-food',
      link: '/donate/food'
    },
    {
      id: 8,
      title: 'Child Education Campaign',
      description: 'Empowering children with quality education, textbooks, and uniforms.',
      image: 'https://saylaniwelfare.com/api/media/file/child-education.jpg',
      badge: 'EDUCATION',
      badgeColor: '#2196f3',
      category: 'education',
      link: '/donate/childrens-education'
    },
  ];
 
  get filteredCards(): DonateCard[] {
    if (this.activeCategory === 'general') return this.allCards;
    return this.allCards.filter(c => c.category === this.activeCategory);
  }
 
  get maxIndex(): number {
    return Math.max(0, this.filteredCards.length - this.cardsPerView);
  }
 
  get dotsArray(): number[] {
    return Array.from({ length: this.maxIndex + 1 }, (_, i) => i);
  }
 
  ngOnInit(): void {
    this.updateSlideWidth();
  }
 
  @HostListener('window:resize')
  onResize(): void {
    this.updateSlideWidth();
    this.currentIndex = 0;
  }
 
  updateSlideWidth(): void {
    const vw = window.innerWidth;
    if (vw < 640) {
      this.cardsPerView = 1;
      this.slideWidth = vw - 40;
    } else if (vw < 1024) {
      this.cardsPerView = 2;
      this.slideWidth = (vw - 80) / 2;
    } else {
      this.cardsPerView = 2;
      this.slideWidth = 540;
    }
  }
 
  setCategory(key: string): void {
    this.activeCategory = key;
    this.currentIndex = 0;
  }
 
  prevSlide(): void {
    if (this.currentIndex > 0) this.currentIndex--;
  }
 
  nextSlide(): void {
    if (this.currentIndex < this.maxIndex) this.currentIndex++;
  }
 
  goToSlide(index: number): void {
    this.currentIndex = index;
  }
}