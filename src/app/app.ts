import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { TopBar } from './components/top-bar/top-bar';
import { Hero } from './components/hero/hero';
import { LiveAppealsComponent } from './components/live-appeals/live-appeals';
import { QuickDonate } from './components/quick-donate/quick-donate';
import { ImpectNumbers } from './components/impect-numbers/impect-numbers';
import { WhatWeDo } from './components/what-we-do/what-we-do';
import { Testimonails } from './components/testimonails/testimonails';
import { Blogs } from './components/blogs/blogs';
import { MediaUpdates } from './components/media-updates/media-updates';
import { LatestNews } from './components/latest-news/latest-news';
import { Footer } from './components/footer/footer';


@Component({
  selector: 'app-root',
  standalone:true,
  imports: [TopBar,Navbar,Hero,LiveAppealsComponent,QuickDonate,ImpectNumbers,WhatWeDo,Testimonails,Blogs,
    MediaUpdates,LatestNews,Footer

  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('SylaniWelfare');
}
