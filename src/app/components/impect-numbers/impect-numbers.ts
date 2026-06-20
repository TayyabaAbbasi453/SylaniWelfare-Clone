import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';


interface Stat {
  icon: string;
  targetValue: number;
  displayValue: string;
  label: string;
  suffix: string;
}
@Component({
  selector: 'app-impect-numbers',
  imports: [CommonModule],
  templateUrl: './impect-numbers.html',
  styleUrl: './impect-numbers.css',
})
export class ImpectNumbers implements OnInit, OnDestroy {
  private observer!: IntersectionObserver;
  private animated = false;
 
  stats: Stat[] = [
    {
       icon: 'bi bi-heart-pulse',  
      targetValue: 1500000,
      displayValue: '1,500,000',
      suffix: '',
      label: 'Lives served every year across Pakistan'
    },
    {
       icon: 'bi bi-fork-knife', 
      targetValue: 250000,
      displayValue: '250,000',
      suffix: '',
      label: 'People Fed Daily'
    },
    {
      icon: 'bi bi-people',   
      targetValue: 12000,
      displayValue: '12,000',
      suffix: '',
      label: 'Family Adoptions every Month'
    },
    {
       icon: 'bi bi-mortarboard',   
      targetValue: 400000,
      displayValue: '4000,000',
      suffix: '',
      label: 'Students taught annually'
    }
  ];
 
  ngOnInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !this.animated) {
          this.animated = true;
          this.startCountUp();
        }
      },
      { threshold: 0.3 }
    );
 
    const section = document.querySelector('.impact-section');
    if (section) this.observer.observe(section);
  }
 
  ngOnDestroy(): void {
    if (this.observer) this.observer.disconnect();
  }
 
  startCountUp(): void {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
 
    this.stats.forEach((stat) => {
      let current = 0;
      const increment = stat.targetValue / steps;
 
      const timer = setInterval(() => {
        current += increment;
        if (current >= stat.targetValue) {
          current = stat.targetValue;
          clearInterval(timer);
        }
        stat.displayValue = this.formatNumber(Math.floor(current));
      }, interval);
    });
  }
 
  formatNumber(num: number): string {
    return num.toLocaleString('en-US');
  }

}
