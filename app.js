let images = ['https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
'https://images.unsplash.com/photo-1519608487953-e999c86e7455?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
'https://images.unsplash.com/photo-1604818659418-1c53672b00f6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
'https://images.unsplash.com/photo-1637166185518-058f5896a2e9?q=80&w=2320&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
'https://images.unsplash.com/photo-1553675559-5046b59a5ca5?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
'https://images.unsplash.com/photo-1485740112426-0c2549fa8c86?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
'https://images.unsplash.com/flagged/photo-1595524288414-a7fda0a12d0c?q=80&w=1312&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
'https://images.unsplash.com/photo-1625314887424-9f190599bd56?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
'https://images.unsplash.com/photo-1634834300387-8015d9fb7550?q=80&w=2232&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
'https://images.unsplash.com/photo-1598040795256-03d22d952f4d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
'https://images.unsplash.com/photo-1573384293689-0327bf65bd86?q=80&w=677&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
'https://images.unsplash.com/photo-1633182203832-76ede0337ca2?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
'https://images.unsplash.com/photo-1627645835237-0743e52b991f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'


]

const layout = [
  {x: 150, y: 100, w: 400, h: 300, img: images[0]},
  {x: 700, y: 200, w: 300, h: 450, img: images[1]},
  {x: 1200, y: 50, w: 500, h: 200, img: images[2]},
  {x: 1900, y: 150, w: 350, h: 400, img: images[3]},
  {x: 2400, y: 300, w: 400, h: 250, img: images[4]},
  {x: 100, y: 700, w: 600, h: 300, img: images[5]},
  {x: 850, y: 800, w: 280, h: 380, img: images[6]},
  {x: 1300, y: 650, w: 450, h: 350, img: images[7]},
  {x: 1900, y: 850, w: 320, h: 280, img: images[8]},
  {x: 400, y: 1300, w: 500, h: 400, img: images[9]},
  {x: 1100, y: 1350, w: 380, h: 300, img: images[10]},
  {x: 1700, y: 1400, w: 450, h: 350, img: images[11]},
  {x: 2300, y: 1250, w: 350, h: 450, img: images[12]}
];

function lerp(start, end, t){
  return start * (1 - t) + end * t;
}

class App{
  constructor(){
    this.container = document.querySelector('#images')
    this.originalSize = { w: 3000, h: 2000 };

    this.scroll = {
      ease: 0.06,
      current: { x: 0, y: 0 },
      target: { x: 0, y: 0 },
      last: { x: 0, y: 0 },
    };

    this.isDragging = false;
    this.drag = { startX: 0, startY: 0, scrollX: 0, scrollY: 0 };

    this.mouse = {
      x: { t: 0.5, c: 0.5 },
      y: { t: 0.5, c: 0.5 },
      press: { t: 0, c: 0 },
    };

    this.items = [];

    // Bind all methods ONCE
    this.onResize     = this.onResize.bind(this);
    this.onWheel      = this.onWheel.bind(this);
    this.onMouseMove  = this.onMouseMove.bind(this);
    this.onMouseDown  = this.onMouseDown.bind(this);
    this.onMouseUp    = this.onMouseUp.bind(this);
    this.render       = this.render.bind(this);

    // Add event listeners
    window.addEventListener('resize', this.onResize);
    window.addEventListener('wheel', this.onWheel, { passive: false });
    window.addEventListener('mousemove', this.onMouseMove);
    window.addEventListener('mouseup', this.onMouseUp);
    document.addEventListener('mousedown', this.onMouseDown);

    this.onResize();
    this.render();
  }

  onResize(){
    this.winW = window.innerWidth;
    this.winH = window.innerHeight;

    this.tileSize = {
      w: this.winW,
      h: this.winW * (this.originalSize.h / this.originalSize.w),
    };

    this.scroll.current = { x: 0, y: 0 };
    this.scroll.target = { x: 0, y: 0 };
    this.scroll.last = { x: 0, y: 0 };

    this.container.innerHTML = '';

    const baseItems = layout.map((d) => {
      const scaleX = this.tileSize.w / this.originalSize.w;
      const scaleY = this.tileSize.h / this.originalSize.h;

      return {
        src: d.img,
        x: d.x * scaleX,
        y: d.y * scaleY,
        w: d.w * scaleX,
        h: d.h * scaleY,
      };
    });

    // PERFORMANCE: Clear items array and use document fragment
    this.items = [];
    const fragment = document.createDocumentFragment();
    const repsY = [0, this.tileSize.h];
    const repsX = [0, this.tileSize.w];

    baseItems.forEach((base) => {
      repsY.forEach((offsetY) => {
        repsX.forEach(offsetX => {
            const wrapper = document.createElement('div');
            wrapper.className = 'item';
            wrapper.style.width = `${base.w}px`;
            wrapper.style.height = `${base.h}px`;
            
            // PERFORMANCE: Use will-change for GPU acceleration
            wrapper.style.willChange = 'transform';

            const image = new Image();
            image.src = base.src;
            // PERFORMANCE: Disable image dragging
            image.draggable = false;
            wrapper.appendChild(image);
            
            // PERFORMANCE: Append to fragment instead of DOM
            fragment.appendChild(wrapper);

            this.items.push({
                wrapper,
                x: base.x + offsetX,
                y: base.y + offsetY,
                w: base.w,
                h: base.h,
                extraY: 0,
                extraX: 0,
                // PERFORMANCE: Store width/height directly instead of rect
                // (rect causes reflow)
            });
        })
      });
    });
    
    // PERFORMANCE: Single DOM append operation
    this.container.appendChild(fragment);
    
    this.tileSize.w *= 2;
    this.tileSize.h *= 2;
  }

  onWheel(e){
    e.preventDefault();
    // PERFORMANCE: Reduce scroll sensitivity to make movement smoother
    const factor = 0.6;
    this.scroll.target.y -= e.deltaY * factor;
    this.scroll.target.x -= e.deltaX * factor;
  }

  onMouseDown(e) {
    e.preventDefault();
    this.isDragging = true;
    document.documentElement.classList.add('dragging');
    this.mouse.press.t = 1;
    this.drag.startX = e.clientX;
    this.drag.startY = e.clientY;
    this.drag.scrollX = this.scroll.target.x;
    this.drag.scrollY = this.scroll.target.y;
  }

  onMouseUp() {
    this.isDragging = false;
    document.documentElement.classList.remove('dragging');
    this.mouse.press.t = 0;
  }

  onMouseMove(e) {
    this.mouse.x.t = e.clientX / this.winW;
    this.mouse.y.t = e.clientY / this.winH;

    if (this.isDragging) {
      const dx = e.clientX - this.drag.startX;
      const dy = e.clientY - this.drag.startY;
      this.scroll.target.x = this.drag.scrollX + dx;
      this.scroll.target.y = this.drag.scrollY + dy;
    }
  }

  render(){
    // PERFORMANCE: Smooth interpolation
    this.scroll.current.x += (this.scroll.target.x - this.scroll.current.x) * this.scroll.ease;
    this.scroll.current.y += (this.scroll.target.y - this.scroll.current.y) * this.scroll.ease;

    // PERFORMANCE: Cache direction checks
    const dirX = this.scroll.current.x > this.scroll.last.x ? 'right' : 'left';
    const dirY = this.scroll.current.y > this.scroll.last.y ? 'down'  : 'up';

    // PERFORMANCE: Cache scroll values outside loop
    const scrollX = this.scroll.current.x;
    const scrollY = this.scroll.current.y;
    const winW = this.winW;
    const winH = this.winH;
    const tileW = this.tileSize.w;
    const tileH = this.tileSize.h;

    // PERFORMANCE: Use for loop instead of forEach (slightly faster)
    const itemsLen = this.items.length;
    for (let i = 0; i < itemsLen; i++) {
        const item = this.items[i];
        
        const posX = item.x + scrollX + item.extraX;
        const posY = item.y + scrollY + item.extraY;
        
        // Bounds checking
        const beforeX = posX > winW;
        const afterX = posX + item.w < 0;
        if (dirX === 'right' && beforeX) item.extraX -= tileW;
        if (dirX === 'left' && afterX) item.extraX += tileW;

        const beforeY = posY > winH;
        const afterY = posY + item.h < 0;
        if (dirY === 'down' && beforeY) item.extraY -= tileH;
        if (dirY === 'up' && afterY) item.extraY += tileH;

        const fx = item.x + scrollX + item.extraX;
        const fy = item.y + scrollY + item.extraY;
        
        // PERFORMANCE: Use translate3d for GPU acceleration
        // Round values to avoid subpixel rendering
        item.wrapper.style.transform = `translate3d(${fx.toFixed(2)}px, ${fy.toFixed(2)}px, 0)`;
    }

    this.scroll.last.x = this.scroll.current.x;
    this.scroll.last.y = this.scroll.current.y;

    requestAnimationFrame(this.render);
  }
}

new App();