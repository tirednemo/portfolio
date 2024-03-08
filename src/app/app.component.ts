import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AfterViewInit, ViewChild, ElementRef } from '@angular/core';

declare const Noise: any;
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule, HomeComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements AfterViewInit {
  @ViewChild('canvas') canvas!: ElementRef<HTMLCanvasElement>;
  title = 'portfolio';

  isMenuOpen: boolean = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  scrollUp() {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });
  }

  ngAfterViewInit() {
    let cv = this.canvas.nativeElement;
    let rect: DOMRect = cv.getBoundingClientRect();

    cv.width = rect.width;
    cv.height = rect.height;

    let ctx: CanvasRenderingContext2D | null = cv.getContext('2d');
    let cvWidth: number = cv.width;
    let cvHeight: number = cv.height;
    const TTL: number = 500;
    const BASE_RADIUS: number = 10;

    const mousePos: { x: number; y: number } = {
      x: cv.width / 2,
      y: cv.height / 2,
    };
    const noise = new Noise(Math.random());
    const speedNoise = new Noise(Math.random());
    let mouseDriven: boolean = false;
    const perlinTimeStart: number = Date.now();

    let trail: Array<{ x: number; y: number; createdAt: number }> = [];

    const BASE_COLOR: Array<number> = [84, 193, 230];
    const TARGET_COLOR: Array<number> = [255, 255, 200];
    const colorFn = (mix: number): string =>
      `rgb(${BASE_COLOR.map((color, i) => {
        return color + mix * (TARGET_COLOR[i] - color);
      })})`;

    const MAX_SPEED: number = 30;

    function bezierTrail() {
      let points: ({ x: number; y: number; createdAt: number } | null)[] = [
        null,
        null,
        null,
        null,
      ];

      for (var i = 0; i < trail.length; i++) {
        let trailPoint = trail[i];
        points[0] = points[1];
        points[1] = points[2];
        points[2] = trailPoint;

        if (points[0] == null) continue;

        let lifeLeft = 1 - (Date.now() - trailPoint.createdAt) / TTL;
        let radius = BASE_RADIUS * lifeLeft;

        var p0 = points[0];
        var p1 = points[1];
        var p2 = points[2];

        if (p0 && p1 && p2) {
          var x0 = (p0.x + p1.x) / 2;
          var y0 = (p0.y + p1.y) / 2;

          var x1 = (p1.x + p2.x) / 2;
          var y1 = (p1.y + p2.y) / 2;

          if (ctx) {
            ctx.beginPath();
            ctx.lineWidth = radius * 2;
            ctx.lineCap = 'round';

            let x = x1 - x0;
            let y = y1 - y0;

            let speed =
              Math.min(Math.sqrt(x * x + y * y), MAX_SPEED) / MAX_SPEED;

            ctx.strokeStyle = colorFn(speed);

            ctx.moveTo(x0, y0);
            ctx.quadraticCurveTo(p1.x, p1.y, x1, y1);
            ctx.stroke();
          }
        }
      }
    }

    function currentPos() {
      let lastSpeed = 0;

      if (trail.length > 1) {
        let x = mousePos.x - trail[trail.length - 2].x;
        let y = mousePos.y - trail[trail.length - 2].y;
        lastSpeed = Math.min(Math.sqrt(x * x + y * y), MAX_SPEED) / MAX_SPEED;
      }

      let timeSinceMoved = Math.min(
        trail.length > 1
          ? (Date.now() - trail[trail.length - 2].createdAt) / 1000
          : 1,
        1
      );

      if (ctx) {
        ctx.beginPath();
        ctx.arc(mousePos.x, mousePos.y, BASE_RADIUS, 0, 2 * Math.PI, false);
        ctx.fillStyle = colorFn((1 - timeSinceMoved) * lastSpeed);
        ctx.fill();
      }
    }

    function simulateMovement() {
      let random = noise.perlin3(
        (Date.now() - perlinTimeStart) / 1000,
        mousePos.x / 10000,
        mousePos.y / 10000
      );
      let randomSpeed = speedNoise.perlin3(
        (Date.now() - perlinTimeStart) / 1000,
        mousePos.x / 10000,
        mousePos.y / 10000
      );

      let randomRadians = (random * 2 - 1) * Math.PI * 2;
      let toCenter = {
        x: cvWidth / 2 - mousePos.x,
        y: cvHeight / 2 - mousePos.y,
      };
      let radiansToCenter = Math.atan2(toCenter.y, toCenter.x);
      let distanceToCenter = Math.sqrt(
        toCenter.x * toCenter.x + toCenter.y * toCenter.y
      );
      let areaRadius = (0.9 * Math.min(cvWidth, cvHeight)) / 2;
      let pullForce =
        distanceToCenter < areaRadius / 2
          ? 0
          : ((distanceToCenter - areaRadius / 2) * 2) / areaRadius;

      pullForce = Math.min(1, Math.max(pullForce, 0));

      let actualAngle =
        randomRadians * (1 - pullForce) + pullForce * radiansToCenter;

      addPoint({
        x: Math.cos(actualAngle) * (3 + 12 * randomSpeed) + mousePos.x,
        y: Math.sin(actualAngle) * (3 + 12 * randomSpeed) + mousePos.y,
      });
    }

    function animate() {
      // clear canvas
      if (ctx) {
        ctx.clearRect(0, 0, cvWidth, cvHeight);
        if (!mouseDriven) {
          simulateMovement();
        }
        trail = trail.filter((tp) => Date.now() - tp.createdAt < TTL);

        ctx.filter = 'blur(3px) opacity(.75)';
        bezierTrail();
        currentPos();
        ctx.filter = 'none';
        bezierTrail();

        //testPath();
        currentPos();
        // call again next time we can draw
        requestAnimationFrame(animate);
      }
    }

    function addPoint(point: any) {
      trail.push({
        x: point.x,
        y: point.y,
        createdAt: Date.now(),
      });

      mousePos.x = point.x;
      mousePos.y = point.y;
    }

    let timerToAuto: ReturnType<typeof setTimeout> | null = null;
    function resetManualTimer(): void {
      if (timerToAuto) clearTimeout(timerToAuto);

      mouseDriven = true;
      timerToAuto = setTimeout(
        (_: unknown) => (mouseDriven = false),
        3000
      ) as any;
    }

    cv.addEventListener('mousemove', function (e: MouseEvent) {
      resetManualTimer();
      addPoint({
        x: e.clientX,
        y: e.clientY,
      });
    });

    cv.addEventListener(
      'touchmove',
      function (e: TouchEvent) {
        resetManualTimer();
        addPoint({
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
        });
      },
      false
    );

    requestAnimationFrame(animate);

    let resizeBounce: ReturnType<typeof setTimeout> | null = null;
    window.addEventListener('resize', function () {
      if (resizeBounce !== null) {
        clearTimeout(resizeBounce);
      }
      resizeBounce = setTimeout(() => {
        var rect = cv.getBoundingClientRect();

        cv.width = rect.width;
        cv.height = rect.height;
        cvWidth = cv.width;
        cvHeight = cv.height;
      }, 250);
    });
  }
}
