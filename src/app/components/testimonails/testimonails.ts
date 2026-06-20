import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit, HostListener } from '@angular/core';

interface Testimonial {
  name: string;
  role: string;
  image: string;
  rating: number;
  timeAgo: string;
  review: string;
}

@Component({
  selector: 'app-testimonails',
  imports: [CommonModule],
  templateUrl: './testimonails.html',
  styleUrl: './testimonails.css',
})
export class Testimonails implements OnInit , OnDestroy {
currentIndex = 0;
  cardsPerView = 2;
  private autoplayTimer: any;
 
  testimonials: Testimonial[] = [
    {
      name: 'Arshad Wali Muhammad',
      role: 'Group Director, Gerry\'s Group',
      image: 'images/testimonials1.jpg',
      rating: 4.5,
      timeAgo: '4 Days Ago',
      review: 'Saylani Welfare Trust is a name that needs no introduction today. The journey this team embarked upon was made possible owing to their zeal, enthusiasm & commitment to the society and by the grace of Allah (SWT), it has become a name that we need and not just the one we want. I wish Saylani\'s team all the success and blessing that they deserve for future, May God bless Saylani and ensure prosperity and happiness for our people, Ameen!'
    },
    {
      name: 'Asif Ismail',
      role: 'C.O.O. & Director, Premier Cables Pvt. Ltd',
      image: 'images/testimonials2.jpg',
      rating: 4.5,
      timeAgo: '4 Days Ago',
      review: 'When we talk about serving humanity, no second thought occurs other than Saylani Welfare Trust. Saylani is doing a tremendous job in terms of everything they do for a troubled humanity. From offering food to the hungry to arranging jobs for jobless people, arranging marriages and dowry for orphaned girls, offering free medical facilities, and much more. We sincerely wish them success in their future endeavors and in raising their standards of serving mankind in a better and more professional way.'
    }
  ];
 
  get maxIndex(): number {
    return Math.max(0, this.testimonials.length - this.cardsPerView);
  }
 
  get slidePercent(): number {
    return 100 / this.cardsPerView;
  }
 
  get dotsArray(): number[] {
    return Array.from({ length: this.maxIndex + 1 }, (_, i) => i);
  }
 
  ngOnInit(): void {
    this.updateCardsPerView();
    this.startAutoplay();
  }
 
  ngOnDestroy(): void {
    this.stopAutoplay();
  }
 
  @HostListener('window:resize')
  onResize(): void {
    this.updateCardsPerView();
    this.currentIndex = 0;
  }
 
  updateCardsPerView(): void {
    this.cardsPerView = window.innerWidth < 768 ? 1 : 2;
  }
 
  prev(): void {
    if (this.currentIndex > 0) { this.currentIndex--; this.resetAutoplay(); }
  }
 
  next(): void {
    if (this.currentIndex < this.maxIndex) { this.currentIndex++; this.resetAutoplay(); }
  }
 
  goTo(i: number): void {
    this.currentIndex = i;
    this.resetAutoplay();
  }
 
  private startAutoplay(): void {
    this.autoplayTimer = setInterval(() => {
      this.currentIndex = this.currentIndex >= this.maxIndex ? 0 : this.currentIndex + 1;
    }, 5000);
  }
 
  private stopAutoplay(): void {
    if (this.autoplayTimer) clearInterval(this.autoplayTimer);
  }
 
  private resetAutoplay(): void {
    this.stopAutoplay();
    this.startAutoplay();
  }
}
