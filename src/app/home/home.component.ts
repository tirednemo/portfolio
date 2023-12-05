import { Component, inject, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkillComponent } from '../skill/skill.component';
import { TimelineComponent } from './timeline.component';
import { ProjectComponent } from '../project/project.component';
import { Project } from '../project';
import { ProjectService } from '../project.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, SkillComponent, ProjectComponent, TimelineComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})

export class HomeComponent {
  projectList: Project[] = [];
  projectService: ProjectService = inject(ProjectService);

  constructor() {
    this.projectList = this.projectService.getAllProjects();
  }


  currentIndex = 0;
  cardsToShow = 3;

  onPrevClick() {
    this.currentIndex = Math.max(this.currentIndex - 1, 0);
  }

  onNextClick() {
    this.currentIndex = Math.min(this.currentIndex + 1, this.projectList.length - this.cardsToShow);
  }


  selectedSkill: string = '';
  @ViewChild('skillPopup', { static: false }) skillPopup!: SkillComponent;

  openSkillPopup(skill: string) {
    this.skillPopup.skillCategory = skill;
    this.skillPopup.showPopup();
  }

  onClosePopup() {
    this.skillPopup.closePopup();
  }

  
}
