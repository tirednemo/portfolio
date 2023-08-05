import { Component, inject, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Stack } from '../stack';
import { StackService } from '../stack.service';

@Component({
  selector: 'app-skill',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skill.component.html',
  styleUrls: ['./skill.component.css'],
})

export class SkillComponent implements OnChanges {
  @Input() skillCategory: string = '';
  showSkillPopup: boolean = false;
  
  stackList: Stack[] = [];
  stackService: StackService = inject(StackService);

  ngOnChanges(changes: SimpleChanges) {
    if (changes['skillCategory'] && this.skillCategory) {
      this.updateStackList();
    }
  }

  async updateStackList() {
    this.stackList = this.stackService.getStackByCategory(this.skillCategory);
  }

  showPopup() {
    this.updateStackList();
    this.showSkillPopup = true;
  }

  closePopup() {
    this.stackList = [];
    this.showSkillPopup = false;
  }
}
