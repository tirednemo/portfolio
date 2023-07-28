import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ProjectService } from '../project.service';
import { Project } from '../project';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article>
      <img
        class="listing-photo"
        [src]="project?.image"
        alt="Exterior photo of {{ project?.name }}"
      />
      <section class="listing-description">
        <h2 class="listing-heading">{{ project?.name }}</h2>
        <p class="listing-location">
          {{ project?.stack }}
        </p>
      </section>
      <section class="listing-features">
        <h2 class="section-heading">About this project</h2>
        <ul>
          <li>bla</li>
          <li>bla</li>
          <li>bla</li>
        </ul>
      </section>
    </article>
  `,
  styleUrls: ['./details.component.css'],
})
export class DetailsComponent {
  route: ActivatedRoute = inject(ActivatedRoute);

  projectService = inject(ProjectService);
  project: Project | undefined;

  constructor() {
    const projectId = Number(this.route.snapshot.params['id']);
    this.project = this.projectService.getProjectById(projectId);
  }

}
