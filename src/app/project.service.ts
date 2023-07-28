import { Injectable } from '@angular/core';
import { Project } from './project';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  constructor() { }

  projectList: Project[] = [
    {
      id: 0,
      name: "BongoFoodies",
      image: "https://img.icons8.com/neon/96/web-design.png",
      stack: "Blade, Laravel, MySQL",
      description: "nice",
      github: "",
      figma: ""
    },
    {
      id: 1,
      name: "AI Logo Designer",
      image: "https://img.icons8.com/neon/96/web-design.png",
      stack: "Sitemesh/Thymeleaf/JSP/React, Bootstrap5, jQuery/AJAX, Spring Boot, Spring Data, Spring Security, MySQL, JPA/Hibernate, JSTL, JSR 303, Gradle/Maven",
      description: "nice",
      github: "",
      figma: ""
    },
    {
      id: 2,
      name: "Not So Classroom",
      image: "https://img.icons8.com/neon/96/web-design.png",
      stack: "Vue, Django, PostGres, MTV",
      description: "nice",
      github: "",
      figma: ""
    },
    {
      id: 3,
      name: "SimCity LiveIt!",
      image: "https://img.icons8.com/neon/96/web-design.png",
      stack: "MERN (MongoDB, Express, React, Node), Heroku",
      description: "nice",
      github: "",
      figma: ""
    },
    {
      id: 4,
      name: "OpenGL LoFi Player",
      image: "https://img.icons8.com/neon/96/web-design.png",
      stack: "SceneBuilder, JavaFX, Java",
      description: "nice",
      github: "",
      figma: ""
    },
    {
      id: 5,
      name: "Bookworm Bear",
      image: "https://img.icons8.com/neon/96/web-design.png",
      stack: "C++, SFML",
      description: "nice",
      github: "",
      figma: ""
    },
    {
      id: 6,
      name: "Cadnece",
      image: "https://img.icons8.com/neon/96/web-design.png",
      stack: "Android Studio, Java, FlaskAPI, MLP/CNN/LSTM/CNN-LSTM",
      description: "nice",
      github: "",
      figma: ""
    },
    {
      id: 6,
      name: "Build & Budget",
      image: "https://img.icons8.com/neon/96/web-design.png",
      stack: "Android Studio, Kotlin, Firebase, Unity, C#",
      description: "nice",
      github: "",
      figma: ""
    },
    {
      id: 7,
      name: "MBTI Personality Test",
      image: "https://img.icons8.com/neon/96/web-design.png",
      stack: "Flutter, Dart",
      description: "nice",
      github: "",
      figma: ""
    },
    {
      id: 9,
      name: "Dhoka The Deception",
      image: "https://img.icons8.com/neon/96/web-design.png",
      stack: "Blender",
      description: "nice",
      github: "",
      figma: ""
    }
  ];

  getAllProjects(): Project[] {
    return this.projectList;
  }
  
  getProjectById(id: number): Project | undefined {
    return this.projectList.find(i => i.id === id);
  }
}
