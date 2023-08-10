import { Injectable } from '@angular/core';
import { Project } from './project';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  constructor() {}

  projectList: Project[] = [
    {
      id: 0,
      name: 'BongoFoodies',
      stack: 'Blade, Laravel, MySQL',
      description: 'A recipe management app',
      feature: ['Good', 'Very good'],

      image: ['https://img.icons8.com/neon/96/web-design.png'],
      demo: 'https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FmaC7lXUcaDohw2TaznQhHs%2FBuild-Budget%3Ftype%3Ddesign%26node-id%3D5-16%26t%3DkY89WmLSEbLXM83G-1%26scaling%3Dscale-down%26page-id%3D0%253A1%26starting-point-node-id%3D5%253A16%26mode%3Ddesign',

      figma: 'https://www.figma.com/proto/maC7lXUcaDohw2TaznQhHs/Build-Budget?type=design&node-id=5-16&t=kY89WmLSEbLXM83G-1&scaling=scale-down&page-id=0%3A1&starting-point-node-id=5%3A16&mode=design',
      github: 'https://github.com/tirednemo/BongoFoodies',

      startDate: new Date('2023-08-01'),
      endDate: new Date('2023-08-01'),
    },
    {
      id: 1,
      name: 'YumCast',
      stack: 'Sitemesh/Thymeleaf/JSP/React, Bootstrap5, jQuery/AJAX, Spring Boot, Spring Data, Spring Security, MySQL, JPA/Hibernate, JSTL, JSR 303, Gradle/Maven',
      description: 'A recipe management app',
      feature: ['Good', 'Very good'],

      image: ['https://img.icons8.com/neon/96/web-design.png'],
      demo: 'https://drive.google.com/file/d/1-vwTsQY1UzHb4N-2Wjm7T5Ul7Hs3778x/view?usp=drive_link',

      figma: 'https://www.figma.com/proto/4oDwPLZQw1JJ6Ymp8N8iW2/Not-So-Classroom',
      github: 'https://github.com/tirednemo/YumCast',

      startDate: new Date('2023-08-01'),
      endDate: new Date('2023-08-01'),
    },
    {
      id: 2,
      name: 'Not So Classroom',
      stack: 'Vue, Django, PostGres',
      description: 'A recipe management app',
      feature: ['Good', 'Very good'],

      image: ['https://img.icons8.com/neon/96/web-design.png'],
      demo: 'https://drive.google.com/file/d/1-vwTsQY1UzHb4N-2Wjm7T5Ul7Hs3778x/view?usp=drive_link',

      figma: 'https://www.figma.com/proto/4oDwPLZQw1JJ6Ymp8N8iW2/Not-So-Classroom',
      github: 'https://github.com/tirednemo/Not-So-Classroom',

      startDate: new Date('2023-08-01'),
      endDate: new Date('2023-08-01'),
    },
    {
      id: 3,
      name: 'SimCity LiveIt!',
      stack: 'MERN (MongoDB, Express, React, Node), Heroku',
      description: 'A recipe management app',
      feature: ['Good', 'Very good'],

      image: ['https://img.icons8.com/neon/96/web-design.png'],
      demo: 'https://drive.google.com/file/d/1-vwTsQY1UzHb4N-2Wjm7T5Ul7Hs3778x/view?usp=drive_link',

      figma: 'https://www.figma.com/proto/4oDwPLZQw1JJ6Ymp8N8iW2/Not-So-Classroom',
      github: 'https://github.com/tirednemo/SimCity-LiveIt',

      startDate: new Date('2023-08-01'),
      endDate: new Date('2023-08-01'),
    },
    {
      id: 4,
      name: 'UwUfi Player',
      stack: 'SceneBuilder, JavaFX, Java, OpenGL',
      description: 'A recipe management app',
      feature: ['Good', 'Very good'],

      image: ['https://img.icons8.com/neon/96/web-design.png'],
      demo: 'https://drive.google.com/file/d/1-vwTsQY1UzHb4N-2Wjm7T5Ul7Hs3778x/view?usp=drive_link',

      figma: 'https://www.figma.com/proto/4oDwPLZQw1JJ6Ymp8N8iW2/Not-So-Classroom',
      github: 'https://github.com/tirednemo/UwUfi-Player',

      startDate: new Date('2023-08-01'),
      endDate: new Date('2023-08-01'),
    },
    {
      id: 5,
      name: 'Bookworm Bear',
      stack: 'C++, SFML',
      description: 'A recipe management app',
      feature: ['Good', 'Very good'],

      image: ['https://img.icons8.com/neon/96/web-design.png'],
      demo: 'https://drive.google.com/file/d/1-vwTsQY1UzHb4N-2Wjm7T5Ul7Hs3778x/view?usp=drive_link',

      figma: 'https://www.figma.com/proto/4oDwPLZQw1JJ6Ymp8N8iW2/Not-So-Classroom',
      github: 'https://github.com/tirednemo/Bookworm-Bear',

      startDate: new Date('2023-08-01'),
      endDate: new Date('2023-08-01'),
    },
    {
      id: 6,
      name: 'Cadence',
      stack: 'Android Studio, Java, FlaskAPI, MLP/CNN/LSTM/CNN-LSTM',
      description: 'A recipe management app',
      feature: ['Good', 'Very good'],

      image: ['https://img.icons8.com/neon/96/web-design.png'],
      demo: 'https://drive.google.com/file/d/1-vwTsQY1UzHb4N-2Wjm7T5Ul7Hs3778x/view?usp=drive_link',

      figma: 'https://www.figma.com/proto/4oDwPLZQw1JJ6Ymp8N8iW2/Not-So-Classroom',
      github: 'https://github.com/tirednemo/Cadence',

      startDate: new Date('2023-08-01'),
      endDate: new Date('2023-08-01'),
    },
    {
      id: 6,
      name: 'Build & Budget',
      stack: 'Android Studio, Kotlin, Firebase, Unity, C#',
      description: 'A recipe management app',
      feature: ['Good', 'Very good'],

      image: ['https://img.icons8.com/neon/96/web-design.png'],
      demo: 'https://drive.google.com/file/d/1-vwTsQY1UzHb4N-2Wjm7T5Ul7Hs3778x/view?usp=drive_link',

      figma: 'https://www.figma.com/proto/4oDwPLZQw1JJ6Ymp8N8iW2/Not-So-Classroom',
      github: 'https://github.com/tirednemo/Build-Budget',

      startDate: new Date('2023-08-01'),
      endDate: new Date('2023-08-01'),
    },
    {
      id: 7,
      name: 'Who am I?',
      stack: 'Flutter, Dart',
      description: 'MBTI Personality Test',
      feature: ['Good', 'Very good'],

      image: ['https://img.icons8.com/neon/96/web-design.png'],
      demo: 'https://drive.google.com/file/d/1-vwTsQY1UzHb4N-2Wjm7T5Ul7Hs3778x/view?usp=drive_link',

      figma: 'https://www.figma.com/proto/4oDwPLZQw1JJ6Ymp8N8iW2/Not-So-Classroom',
      github: 'https://github.com/tirednemo/BongoFoodies',

      startDate: new Date('2023-08-01'),
      endDate: new Date('2023-08-01'),
    },
    {
      id: 9,
      name: 'Dhoka The Deception',
      stack: 'Blender',
      description: 'A recipe management app',
      feature: ['Good', 'Very good'],

      image: ['https://img.icons8.com/neon/96/web-design.png'],
      demo: 'https://drive.google.com/file/d/1-vwTsQY1UzHb4N-2Wjm7T5Ul7Hs3778x/view?usp=drive_link',

      figma: 'https://www.figma.com/proto/4oDwPLZQw1JJ6Ymp8N8iW2/Not-So-Classroom',
      github: 'https://github.com/tirednemo/Dhoka',

      startDate: new Date('2023-08-01'),
      endDate: new Date('2023-08-01'),
    },
    // {
    //   id: 0,
    //   name: 'Name',
    //   stack: 'A, B, C',
    //   description: 'An app',
    //   feature: ['Good', 'Very good'],

    //   image: ['https://img.icons8.com/neon/96/web-design.png'],
    //   demo: 'https://drive.google.com/file/',

    //   figma: 'https://www.figma.com/proto/',
    //   github: 'https://github.com/tirednemo/',

    //   startDate: new Date('2023-08-01'),
    //   endDate: new Date('2023-08-01'),
    // }
  ];

  getAllProjects(): Project[] {
    return this.projectList;
  }

  getProjectById(id: number): Project | undefined {
    return this.projectList.find((i) => i.id === id);
  }
}
