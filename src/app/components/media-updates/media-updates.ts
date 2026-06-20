import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

 
interface MediaItem {
  title: string;
  thumbnail: string;
  date: string;
  type: 'video' | 'image';
  link: string;
}

@Component({
  selector: 'app-media-updates',
  imports: [CommonModule],
  templateUrl: './media-updates.html',
  styleUrl: './media-updates.css',
})
export class MediaUpdates {
    mediaItems: MediaItem[] = [
    {
      title: 'Maulana Abdul Habib Attari Visits Saylani Zaitoon Ashraf IT Park',
      thumbnail: 'images/media-1.jpg',
      date: '19/1/2026',
      type: 'video',
      link: '/media/maulana-visit'
    },
    {
      title: 'Saylani Welfare Trust & KAACIB Job Fair',
      thumbnail: 'images/media-2.jpg',
      date: '19/1/2026',
      type: 'video',
      link: '/media/kaacib-job-fair'
    },
    {
      title: 'Khyber Pakhtunkhwa Floods – Saylani Welfare Relief...',
      thumbnail: 'images/media-3.jpg',
      date: '19/1/2026',
      type: 'video',
      link: '/media/kpk-floods-relief'
    }
    // {
    //   title: 'Saylani Free Medical Camp Serves 500+ Patients in Rural Areas',
    //   thumbnail: 'assets/images/media-4.webp',
    //   date: '15/1/2026',
    //   type: 'video',
    //   link: '/media/free-medical-camp'
    // },
    // {
    //   title: 'IT Education Program Launch – Empowering Youth Across Pakistan',
    //   thumbnail: 'assets/images/media-5.webp',
    //   date: '10/1/2026',
    //   type: 'video',
    //   link: '/media/it-education-launch'
    // },
    // {
    //   title: 'Dastarkhwan Expansion – New Centers Opened in KPK and Balochistan',
    //   thumbnail: 'assets/images/media-6.webp',
    //   date: '5/1/2026',
    //   type: 'video',
    //   link: '/media/dastarkhwan-expansion'
    // },
  ];
}
