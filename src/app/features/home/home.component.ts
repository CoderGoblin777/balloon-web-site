import { Component } from '@angular/core';
import { ContactCtaComponent } from './components/contact-cta/contact-cta.component';
import { GallerySlideshowComponent } from './components/gallery-slideshow/gallery-slideshow.component';
import { HeroComponent } from './components/hero/hero.component';
import { ServicesComponent } from './components/services/services.component';
import { FloatingBalloonsComponent } from '../../shared/components/floating-balloons/floating-balloons.component';
import { SiteHeaderComponent } from '../../shared/components/site-header/site-header.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    ContactCtaComponent,
    FloatingBalloonsComponent,
    GallerySlideshowComponent,
    HeroComponent,
    ServicesComponent,
    SiteHeaderComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {}
