import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { animate, keyframes, query, stagger, style, transition, trigger } from '@angular/animations';
import { Balloon } from '../../../core/models/balloon.model';

const BALLOON_FLOAT_MS = 3000;
const BALLOON_STAGGER_MS = 180;
const BALLOON_SEQUENCE_MS = 4000;

@Component({
  selector: 'app-floating-balloons',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './floating-balloons.component.html',
  styleUrl: './floating-balloons.component.scss',
  animations: [
    trigger('balloonFloat', [
      transition(':enter', [
        query(
          '.floating-balloon',
          [
            style({ transform: 'translateY(16vh) scale(0.85)', opacity: 0 }),
            stagger(BALLOON_STAGGER_MS, [
              animate(
                `${BALLOON_FLOAT_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                keyframes([
                  style({ transform: 'translateY(16vh) scale(0.85) rotate(-5deg)', opacity: 0, offset: 0 }),
                  style({ transform: 'translateY(2vh) scale(0.92) rotate(3deg)', opacity: 1, offset: 0.16 }),
                  style({ transform: 'translateY(-72vh) scale(1) rotate(-2deg)', opacity: 1, offset: 0.72 }),
                  style({ transform: 'translateY(-96vh) scale(1.03) rotate(2deg)', opacity: 1, offset: 0.88 }),
                  style({ transform: 'translateY(-108vh) scale(1.04) rotate(4deg)', opacity: 0, offset: 1 })
                ])
              )
            ])
          ],
          { optional: true }
        )
      ])
    ])
  ]
})
export class FloatingBalloonsComponent implements OnInit {
  showWelcomeBalloons = true;

  readonly balloons: Balloon[] = [
    { color: '#b9e6ff', left: '8%' },
    { color: '#ffad8d', left: '22%' },
    { color: '#8fd4ff', left: '40%' },
    { color: '#ffc8b4', left: '58%' },
    { color: '#37a9e8', left: '73%' },
    { color: '#dff5ff', left: '88%' }
  ];

  ngOnInit(): void {
    window.setTimeout(() => {
      this.showWelcomeBalloons = false;
    }, BALLOON_SEQUENCE_MS);
  }
}
