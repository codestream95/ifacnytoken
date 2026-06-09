export const honeybee = () => {
  (() => {
    const cnv = document.querySelector(`#honeybee`);
    const ctx = cnv.getContext(`2d`);
    let cw, ch, cx, cy;
    function init() {
      cw = cnv.width = window.innerWidth * 2;
      ch = cnv.height = window.innerWidth < 600 ? window.innerHeight * 8 :  window.innerHeight * 4;
      cx = cw / 2;
      cy = ch / 2;

      // cw = cnv.width = window.innerWidth;
      // ch = cnv.height = window.innerWidth < 600 ? window.innerHeight * 4 :  window.innerHeight * 2;
      // cx = cw / 2;
      // cy = ch / 2;
    }
    // function init() {
    //     cw = cnv.width = window.innerWidth * 2;
    //     ch = cnv.height = window.innerWidth < 600 ? window.innerHeight * 6 : window.innerHeight * 3;
    //     cx = cw / 3;
    //     cy = ch / window.innerWidth < 600 ? 6 : 2;
    // }
    init();
    window.addEventListener(`resize`, init);


    const cfg = {
      bgFillColor: 'rgba(26,29,112,.04)',
      dirsCount: 6,
      stepsToTurn: 20,
      dotSize: 4,
      dotCount: 700,
      dotVelocity: 4,
      distance: 300,
    }


    function drawRect(color, x, y, w, h, shadowColor, shadowBlur, gco) {
      ctx.globalCompositeOperation = gco;
      ctx.shadowColor = shadowColor || 'black';
      ctx.shadowBlur = shadowBlur;
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    }


    class Dot {
      constructor() {
        this.pos = { x: cx, y: cy };
        this.dir = (Math.random() * 3 | 0) * 2;
        this.step = 0;

      }

      redrawDot() {
        let color = '#09DEBC';
        let size = cfg.dotSize;
        let blur = 0;
        let x = this.pos.x - size / 2;
        let y = this.pos.y - size / 2;

        drawRect(color, x, y, size, size, color, blur);
      }

      moveDot() {
        this.step++;
        this.pos.x += dirstList[this.dir].x * cfg.dotVelocity;
        this.pos.y += dirstList[this.dir].y * cfg.dotVelocity;
      }

      changeDir() {
        if (this.step % cfg.stepsToTurn === 0) {
          this.dir = Math.random() > .5
            ? (this.dir + 1) % cfg.dirsCount
            : (this.dir + cfg.dirsCount - 1) % cfg.dirsCount
        }
      }

      killDot(id) {
        let percent = Math.exp(this.step / cfg.distance) * Math.random();

        if (percent > 100) {
          dotList.splice(id, 1);
        }
      }
    }

    const dirstList = [];

    function createDirs() {
      for (let i = 0; i < 360; i += 360 / cfg.dirsCount) {
        let x = Math.cos(i * Math.PI / 180);
        let y = Math.sin(i * Math.PI / 180);
        dirstList.push({ x: x, y: y })
      }
    }

    createDirs();

    let dotList = [];
    function addDot() {
      if (dotList.length < cfg.dotCount && Math.random() > .8) {
        dotList.push(new Dot());
      }
    }

    function refreshDots() {
      dotList.forEach((i, id) => {
        i.moveDot();
        i.redrawDot();
        i.changeDir();
        i.killDot(id);
      })
    }

    let dot = new Dot();

    function loop() {
      drawRect(cfg.bgFillColor, 0, 0, cw, ch, 0, 0);
      addDot();
      refreshDots();

      requestAnimationFrame(loop)
    }

    loop();

  })();

}


export const bubbles = () => {

  var canvas = document.querySelector("#bubbles");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  var c = canvas.getContext("2d"); /*context*/
  /*c.fillStyle = "rgba(255, 0, 0, 0.5)";
  c.fillRect(105 , 100, 100, 100);
  c.fillStyle = "rgba(0, 0, 255, 0.5)";
  c.fillRect(210, 90, 95, 110);
  c.fillStyle = "rgba(0, 255, 0, 0.5)";
  c.fillRect(310, 80, 90, 120);
  
  //line
  c.beginPath();
  c.moveTo( 400, 300);
  c.lineTo(500, 500); 
  c.lineTo(600, 600);
  c.strokeStyle = "red";
  c.stroke();
  
  //arc
  c.beginPath();
  c.arc(200 , 300, 30, 0, Math.PI * 2 ,false);
  c.strokeStyle = 'blue';
  c.stroke();
  
  for (let i = 0; i <100; i++) {
      var x = Math.random() * window.innerWidth;
      var y = Math.random() * window.innerHeight;
      var letters = '0123456789ABCDEF';
      var color = '#';
      color += letters[Math.floor(Math.random() * 16)];
      c.beginPath();
      c.arc((x) , (y), 30, 0, Math.PI * 2, false);
      c.strokeStyle = 'blue';
      c.stroke();
       
  }
  */
  var mouse = {
    x: undefined,
    y: undefined
  };

  var maxRadius = 40;
  var minRadius = 2;
  var colourArray = ["#02EAB8", "#F5194A", "#fff", "#173175", "#173175"];

  window.addEventListener("resize", function () {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    init();
  });

  function Circle(x, y, dx, dy, radius, colorFill) {
    this.x = x;
    this.y = y;
    this.dx = dx;
    this.dy = dy;
    this.radius = radius;
    this.minRadius = radius;
    this.draw = function () {
      c.beginPath();
      c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);

      c.fillStyle = colorFill;
      c.fill();
    };

    this.update = function () {
      if (this.x + this.radius > window.innerWidth || this.x - this.radius < 0) {
        this.dx = -this.dx;
      }
      if (this.y + this.radius > window.innerHeight || this.y - this.radius < 0) {
        this.dy = -this.dy;
      }
      this.y = this.y + this.dy;
      this.x = this.x + this.dx;
      //interactivaity

      this.draw();
    };
  }

  var circleArray = [];

  function init() {
    let bubblesCount = window.innerWidth < 600 ? 100 : 250;
    circleArray = [];
    //red dots
    for (var i = 0; i < bubblesCount; i++) {
      var x = Math.random() * (window.innerWidth - radius * 2) + radius;
      var dx = (Math.random() - 0.5) * 2;
      var y = Math.random() * (window.innerHeight - radius * 2) + radius;
      var dy = (Math.random() - 0.5) * 2;
      var radius = Math.random() * 4 + 1;
      circleArray.push(
        new Circle(
          x,
          y,
          dx,
          dy,
          radius,
          colourArray[Math.floor(Math.random() * colourArray.length)]
        )
      );
    }
  }

  function animate() {
    requestAnimationFrame(animate);
    c.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (var i = 0; i < circleArray.length; i++) {
      circleArray[i].update();
    }
  }
  init();
  animate();

}


