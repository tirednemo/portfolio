import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ProjectService } from '../project.service';
import { Project } from '../project';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.css'],
})

export class DetailsComponent {
  route: ActivatedRoute = inject(ActivatedRoute);

  projectService = inject(ProjectService);
  project: Project | undefined;

  constructor(private sanitizer: DomSanitizer) {
    const projectId = Number(this.route.snapshot.params['id']);
    this.project = this.projectService.getProjectById(projectId);
  }

  demoUrl: SafeResourceUrl | null = null;

  ngOnInit() {
    if (this.project && this.project.demo) {
      this.demoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.project.demo);
    }
  }
}
