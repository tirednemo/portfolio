import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Project } from '../project';

@Component({
  selector: 'app-project',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterOutlet],
  template: `
    <div class="project-container project-card">
      <img
        [src]="project.image"
        alt="expense-tracker"
        loading="lazy"
        class="project-pic"
      />
      <h3 class="project-title">{{ project.name }}</h3>
      <p class="project-details">
        {{ project.stack }}
      </p>
      <a [routerLink]="['/details', project.id]" class="project-link">Check it Out</a>
    </div>
  `,
  styleUrls: ['./project.component.css'],
})
export class ProjectComponent {
  @Input() project!: Project; //The exclamation point is called the non-null assertion operator and it tells the TypeScript compiler that the value of this property won't be null or undefined.
}
