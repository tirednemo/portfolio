import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'portfolio';

  // scroll to top functionality
  filterResults() {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });
  }

  menu() {
    // ul.classList.toggle("show");
  }

  // Close hamburger menu when a link is clicked

  // Select nav links
  // const navLink = document.querySelectorAll(".nav-link");

  // navLink.forEach((link) =>
  //   link.addEventListener("click", () => {
  //     ul.classList.remove("show");
  //   })
  // );
}
