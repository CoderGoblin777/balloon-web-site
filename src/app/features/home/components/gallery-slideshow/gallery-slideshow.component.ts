import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { BehaviorSubject, Subscription, fromEvent, interval, map, startWith } from 'rxjs';
import { Slide } from '../../../../core/models/slide.model';
import { SlideshowService } from '../../../../core/services/slideshow.service';

@Component({
  selector: 'app-gallery-slideshow',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery-slideshow.component.html',
  styleUrl: './gallery-slideshow.component.scss'
})
export class GallerySlideshowComponent implements OnInit, OnDestroy {
  slides: Slide[] = [];
  currentSlide = 0;
  isMobile$ = new BehaviorSubject<boolean>(false);
  private subscriptions = new Subscription();

  constructor(private readonly slideshowService: SlideshowService) {}

  ngOnInit(): void {
    this.slides = this.slideshowService.getSlides();

    this.subscriptions.add(
      interval(4500).subscribe(() => this.nextSlide())
    );

    this.subscriptions.add(
      fromEvent(window, 'resize')
        .pipe(
          startWith(null),
          map(() => window.innerWidth < 760)
        )
        .subscribe((isMobile) => this.isMobile$.next(isMobile))
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  previousSlide(): void {
    this.currentSlide = this.currentSlide === 0 ? this.slides.length - 1 : this.currentSlide - 1;
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
  }
}
