import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';


interface Initiative {
  title: string;
  image?: string;
  category: string;
  featured?: boolean;
  statLabel?: string;
  statNumber?: string;
}
 
interface Tab {
  key: string;
  label: string;
}

@Component({
  selector: 'app-what-we-do',
  imports: [CommonModule],
  templateUrl: './what-we-do.html',
  styleUrl: './what-we-do.css',
})
export class WhatWeDo {
 activeTab = 'all';
 
  tabs: Tab[] = [
    { key: 'all',       label: 'All' },
    { key: 'medical',   label: 'Medical' },
    { key: 'welfare',   label: 'Welfare' },
    { key: 'education', label: 'Education' },
  ];
 
  allItems: Initiative[] = [
    {
      title: 'Dastarkhwan',
      image: 'images/dastarkhwan.webp',
      category: 'welfare',
      statLabel: 'DASTARKHWAN',
      statNumber: '250,000'
    },
    {
      title: 'Clean Water',
      category: 'welfare',
      image:'images/water.webp',
      statLabel: 'CLEAN WATER',
      statNumber: '35M'
    },
    {
      title: 'SBIL',
      image: 'images/sbil.webp',
      category: 'welfare',
      statLabel: 'SBIL',
      statNumber: '4,500'
    },
    {
      title: 'Old Age',
      image: 'images/old-age-home.png',
      category: 'welfare',
      statLabel: 'OLD AGE',
      statNumber: '90'
    },
    {
      title: 'Orphanage',
      image: 'images/orphange.jpg',
      category: 'welfare',
      statLabel: 'ORPHANAGE',
      statNumber: '300'
    },
    {
      title: 'Vocational Training',
      image: 'images/training.jpg',
      category: 'education',
      statLabel: 'VOCATIONAL',
      statNumber: '3000'
    },
    {
      title: 'SMIT',
      image: 'images/smit.jpg',
      category: 'education',
      statLabel: 'SMIT',
      statNumber: '200,000'
    },
    {
      title: 'Mother & Child',
      image: 'images/health.png',
      category: 'medical',
      statLabel: 'MOTHER & CHILD',
      statNumber: '11,900'
    },
  ];
 
  get filteredItems(): Initiative[] {
    if (this.activeTab === 'all') return this.allItems;
    return this.allItems.filter(item => item.category === this.activeTab);
  }
 
  setTab(key: string): void {
    this.activeTab = key;
  }
}