/*--------------------
Utils
--------------------*/
const mapRange = (a, b, c, d, e) => {
  return ((a - b) * (e - d)) / (c - b) + d;
};
const lerp = (v0, v1, t) => {
  return v0 * (1 - t) + v1 * t;
};
const random = (min, max) => min + Math.random() * (max - min);
const sin = t => Math.sin(t);
const cos = t => Math.cos(t);
const PI = Math.PI;
const TAO = PI * 2;
const LOOP = 4;

/*--------------------
Raf
--------------------*/
class Raf {
  constructor() {
    this.raf();
  }

  raf() {
    if (this.onRaf) {
      window.requestAnimationFrame(() => {
        const o = {};
        o.time = window.performance.now() / 1000;
        o.playhead = (o.time % LOOP) / LOOP;
        this.raf();
        this.onRaf(o);
      });
    }
  }
}

const width = window.innerWidth;
const height = window.innerHeight;

/*--------------------
Canvas
--------------------*/
class Canvas extends Raf {
  constructor(obj) {
    super();
    this.canvas = document.getElementById(obj.id);
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    this.events();
  }

  resize() {
    this.dpr = window.devicePixelRatio;
    this.canvas.style.width = `${width}px`;
    this.canvas.style.height = `${height}px`;
    this.canvas.width = width * this.dpr;
    this.canvas.height = height * this.dpr;
    this.ctx = this.canvas.getContext('2d');
    this.ctx.scale(this.dpr, this.dpr);
  }

  events() {
    window.addEventListener('resize', this.resize);
  }

  clear() {
    this.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }

  onRaf() {
    this.clear();
  }
}

/*--------------------
Fur
--------------------*/
class Fur extends Raf {
  constructor(obj) {
    super();
    Object.assign(this, obj);
  }

  draw(playhead, time) {
    this.ctx.fillStyle = 'white';
    this.ctx.save();
    this.ctx.translate(this.x * this.width, this.y * this.height);
    const n =
      0.5 +
      0.5 *
        this.noise.noise3D(
          time * 0.1 + this.x * 0.03,
          time * 0.1 + this.y * 0.02,
          time * 0.2
        );
    const n2 = (n * 50) % 14;

    this.ctx.fillStyle = `hsl(${-50 + this.y * 1.5}, 70%, ${n2 * 2}%)`;
    this.ctx.font = '25px Helvetica, Arial';
    this.ctx.fillText(String.fromCharCode(64 + Math.round(n2 * 0.4)), 0, 0);

    this.ctx.restore();
  }

  onRaf({ playhead, time }) {
    this.draw(playhead, time);
  }
}

/*--------------------
Init
--------------------*/
const canvas = new Canvas({
  id: 'canvas'
});

const simplex = new SimplexNoise();
const size = width / 20;

for (let y = 0; y < size; y++) {
  for (let x = 0; x < size; x++) {
    new Fur({
      x: x,
      y: y,
      width: width / size,
      height: width / size,
      noise: simplex,
      ctx: canvas.ctx
    });
  }
}
