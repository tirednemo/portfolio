import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectComponent } from '../project/project.component';
import { Project } from '../project';
import { ProjectService } from '../project.service';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ProjectComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  projectList: Project[] = [];
  projectService: ProjectService = inject(ProjectService);

  applyForm = new FormGroup({
    name: new FormControl(''),
    email: new FormControl(''),
    message: new FormControl('')
  });

  constructor() {
    this.projectList = this.projectService.getAllProjects();
  }

  scrollUp() {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });
  }

  currentIndex = 0;
  cardsToShow = 3;

  onPrevClick() {
    this.currentIndex = Math.max(this.currentIndex - 1, 0);
  }

  onNextClick() {
    this.currentIndex = Math.min(
      this.currentIndex + 1,
      this.projectList.length - this.cardsToShow
    );
  }

  submitApplication() {
    const name: string = this.applyForm.value.name ?? '';
    const email: string = this.applyForm.value.email ?? '';
    const message: string = this.applyForm.value.message ?? '';
    console.log(`Message received: name: ${name}, email: ${email}, messgae: ${message}.`);
  }
}
