import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({selector:'app-services',standalone:true,imports:[CommonModule],templateUrl:'./services.component.html',styleUrl:'./services.component.scss'})
export class ServicesComponent {
  readonly services=[
    {title:'Garlands',description:'Customized balloon garlands to your theme and space.'},
    {title:'Arches',description:'Grand entrances and photo moments for birthdays, weddings, and launches.'},
    {title:'Backdrops',description:'Balloon walls, shimmer walls, and picture-perfect party scenes.'}
  ];
}
