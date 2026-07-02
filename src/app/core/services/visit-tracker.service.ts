import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class VisitTrackerService {
  private readonly storageKey = 'balloonSiteVisited';

  isFirstVisit(): boolean {
    return localStorage.getItem(this.storageKey) !== 'true';
  }

  markVisited(): void {
    localStorage.setItem(this.storageKey, 'true');
  }
}
