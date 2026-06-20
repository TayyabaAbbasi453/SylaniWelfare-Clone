import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
 
interface NewsItem {
  title: string;
  image: string;
  date: string;
  link: string;
}

@Component({
  selector: 'app-latest-news',
  imports: [CommonModule],
  templateUrl: './latest-news.html',
  styleUrl: './latest-news.css',
})
export class LatestNews {
   newsItems: NewsItem[] = [
    {
      title: 'Maulana Bashir Farooq Qadri reaches among flood victi...',
      image: 'images/news-1.jpg',
      date: '20/1/2026',
      link: '/news/maulana-bashir-flood-victims'
    },
    {
      title: 'A Heartfelt Visit of Saad Afridi CEO of Scents N Stories',
      image: 'images/news-2.jpg',
      date: '20/1/2026',
      link: '/news/saad-afridi-visit'
    },
    {
      title: 'Javed Alam Odho, Additional IG Karachi, at Saylani Head...',
      image: 'images/news-3.jpg',
      date: '20/1/2026',
      link: '/news/javed-alam-odho-visit'
    },
    {
      title: 'Saylani Mega IT Exam 2025— A Glimpse of the Future!',
      image: 'images/news-4.webp',
      date: '20/1/2026',
      link: '/news/mega-it-exam-2025'
    },
  ];
}
