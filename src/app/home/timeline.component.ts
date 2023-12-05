import { Component, OnInit, ElementRef, HostListener } from '@angular/core';
@Component({
  selector: 'app-timeline',
  standalone: true,
  templateUrl: './timeline.component.html',
  styleUrls: ['./timeline.component.css']
})
export class TimelineComponent implements OnInit {
  element: HTMLElement;
  blocks!: HTMLCollectionOf<Element>;
  images!: HTMLCollectionOf<Element>;
  contents!: HTMLCollectionOf<Element>;
  offset: number = 0.8; // You can set your desired offset value

  constructor(private el: ElementRef) {
    this.element = el.nativeElement;
  }

  ngOnInit() {
    this.blocks = this.element.getElementsByClassName("cd-timeline__block");
    this.images = this.element.getElementsByClassName("cd-timeline__img");
    this.contents = this.element.getElementsByClassName("cd-timeline__content");
    this.showBlocks();
  }

  @HostListener('window:scroll', ['$event'])
  onScroll(event: Event) {
    this.showBlocks();
  }

  showBlocks() {
    console.log(this.blocks.length);
    for (let i = 0; i < this.blocks.length; i++) {
      if (
        this.contents[i].classList.contains("cd-timeline__content--hidden") &&
        this.blocks[i].getBoundingClientRect().top <= window.innerHeight * this.offset
      ) {
        // Add bounce-in animation
        this.images[i].classList.add("cd-timeline__img--bounce-in");
        this.contents[i].classList.add("cd-timeline__content--bounce-in");
        this.images[i].classList.remove("cd-timeline__img--hidden");
        this.contents[i].classList.remove("cd-timeline__content--hidden");
      }
    }
  }
}