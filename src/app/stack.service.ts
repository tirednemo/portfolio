import { Injectable } from '@angular/core';
import { Stack } from './stack';

@Injectable({
  providedIn: 'root',
})
export class StackService {
  constructor() {}

  stackList: Stack[] = [
    {
      name: 'HTML',
      logoUrl: "https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" ,
      category: 'Web Development',
    },
    {
      name: 'CSS',
      logoUrl: "https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg",
      category: 'App Development',
    }
  ];

  getStackByCategory(category: string): Stack[] {
    return this.stackList.filter(i => i.category == category);
  }
}
