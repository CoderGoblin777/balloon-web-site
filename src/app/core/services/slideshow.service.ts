import { Injectable } from '@angular/core';
import { Slide } from '../models/slide.model';

@Injectable({ providedIn: 'root' })
export class SlideshowService {
  getSlides(): Slide[] {
    return [
      {
        image: 'assets/images/balloon-setup-1.svg',
        title: 'Elegant Balloon Garlands',
        subtitle: 'Perfect for birthdays, showers, graduations, and corporate events.'
      },
      {
        image: 'assets/images/balloon-setup-2.svg',
        title: 'Custom Color Themes',
        subtitle: 'Match your event colors with modern balloon designs.'
      },
      {
        image: 'assets/images/balloon-setup-3.svg',
        title: 'Statement Backdrops',
        subtitle: 'Photo-ready installations that make every celebration pop.'
      }
    ];
  }
}
