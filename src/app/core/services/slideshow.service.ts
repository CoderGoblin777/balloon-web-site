import { Injectable } from '@angular/core';
import { Slide } from '../models/slide.model';

@Injectable({ providedIn: 'root' })
export class SlideshowService {
  getSlides(): Slide[] {
    return [
      {
        image: 'assets/images/backToSchool.png',
        title: 'Elegant Balloon Garlands',
        subtitle: 'Perfect for birthdays, showers, graduations, and corporate events.'
      },
      {
        image: 'assets/images/fullGarland.png',
        title: 'Elegant Balloon Garlands',
        subtitle: 'Perfect for birthdays, showers, graduations, and corporate events.'
      },
      {
        image: 'assets/images/animalBabyShower.png',
        title: 'Custom Color Themes',
        subtitle: 'Match your event colors with modern balloon designs.'
      },
      {
        image: 'assets/images/cookieMonsterpng.png',
        title: 'Custom Color Themes',
        subtitle: 'Match your event colors with modern balloon designs.'
      },
      {
        image: 'assets/images/girlShower.png',
        title: 'Custom Color Themes',
        subtitle: 'Match your event colors with modern balloon designs.'
      },
      {
        image: 'assets/images/greenShower.png',
        title: 'Custom Color Themes',
        subtitle: 'Match your event colors with modern balloon designs.'
      },
      {
        image: 'assets/images/tinker.png',
        title: 'Custom Color Themes',
        subtitle: 'Match your event colors with modern balloon designs.'
      },
      {
        image: 'assets/images/movieNight.png',
        title: 'Statement Backdrops',
        subtitle: 'Photo-ready installations that make every celebration pop.'
      },
      {
        image: 'assets/images/goldBackDrop.png',
        title: 'Statement Backdrops',
        subtitle: 'Photo-ready installations that make every celebration pop.'
      },
      {
        image: 'assets/images/letsCelebrate.png',
        title: 'Statement Backdrops',
        subtitle: 'Photo-ready installations that make every celebration pop.'
      },
      {
        image: 'assets/images/ribbons.png',
        title: 'Statement Backdrops',
        subtitle: 'Photo-ready installations that make every celebration pop.'
      },
      {
        image: 'assets/images/shimmerball.png',
        title: 'Statement Backdrops',
        subtitle: 'Photo-ready installations that make every celebration pop.'
      },
      {
        image: 'assets/images/singleTower.png',
        title: 'Statement Backdrops',
        subtitle: 'Photo-ready installations that make every celebration pop.'
      }
      
    ];
  }
}
