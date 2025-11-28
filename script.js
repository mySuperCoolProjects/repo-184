// Poligon Animate (pa_*);

const pa_headerEl = document.querySelector('header#poligon-animate') || false;

if (pa_headerEl) {
  //add svg to header
  const pa_svgEl = pa_createSvg();
  pa_headerEl.append(pa_svgEl);

  //add snap point to h1
  const pa_headerH1El = pa_headerEl.querySelector('h1');
  const pa_snapPointEl = pa_createSnapPoint();
  pa_headerH1El.append(pa_snapPointEl);

  //add animation point to header
  const pa_animationPointEl = pa_createAnimationPoint();
  pa_headerEl.append(pa_animationPointEl);

  //poligon-shapes
  const pa_shapes = [
    {
      points: [
        [0, 0],
        [50, 0]
      ],
      color: pa_createRandomColor()
    },
    {
      points: [
        [50, 0],
        [100, 0]
      ],
      color: pa_createRandomColor()
    },
    {
      points: [
        [100, 0],
        [100, 50]
      ],
      color: pa_createRandomColor()
    },
    {
      points: [
        [100, 50],
        [100, 100]
      ],
      color: pa_createRandomColor()
    },
    {
      points: [
        [100, 100],
        [50, 100]
      ],
      color: pa_createRandomColor()
    },
    {
      points: [
        [50, 100],
        [0, 100]
      ],
      color: pa_createRandomColor()
    },
    {
      points: [
        [0, 100],
        [0, 50]
      ],
      color: pa_createRandomColor()
    },
    {
      points: [
        [0, 50],
        [0, 0]
      ],
      color: pa_createRandomColor()
    }
  ];

  // add poligons to svg
  const pa_poligonShapes = [];
  pa_shapes.forEach(shape => {
    pa_poligonEl = pa_createPoligon(shape);
    pa_svgEl.appendChild(pa_poligonEl);
    pa_poligonShapes.push(pa_poligonEl);
  });

  // event handlers
  window.onresize = pa_updatePoligonShapes;
  if (pa_headerEl.classList.contains('pa-mouseeffect')) {
    pa_headerEl.addEventListener('mouseout', pa_animateToSnapPoint);
    pa_headerEl.addEventListener('mousemove', pa_followMouse);
    pa_headerEl.addEventListener('mouseover', pa_followMouse);
  }

  // start
  let pa_snapAnimate = true;
  pa_animateToSnapPoint();
  function pa_animateToSnapPoint() {
    pa_snapAnimate = true;
    let steps = 100;
    let point = pa_getPointRelativePosition();
    let pointX = point[0];
    let pointY = point[1];
    let target = pa_getSnapPointRelativePosition();
    let targetX = target[0];
    let targetY = target[1];
    let distX = pointX - targetX;
    let distY = pointY - targetY;
    let stepX = distX / steps;
    let stepY = distY / steps;
    let count = 0;
    let loopId = setInterval(() => {
      animate();
    }, 1);

    function animate() {
      count++;
      if (pa_snapAnimate && count < steps) {
        pa_animationPointEl.style.left =
          (pointX - stepX * count).toFixed(2) + '%';
        pa_animationPointEl.style.top = (pointY - stepY * count).toFixed(2) + '%';
        pa_updatePoligonShapes();
      } else {
        clearInterval(loopId);
      }
    }

    console.log([pa_animationPointEl.style.left, pa_animationPointEl.style.top]);
  }

  function pa_createSvg() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.classList.add('poligon-animate-svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('preserveAspectRatio', 'none');
    return svg;
  }

  function pa_createSnapPoint() {
    const point = document.createElement('span');
    point.id = 'snap-point';
    return point;
  }

  function pa_createAnimationPoint() {
    const point = document.createElement('div');
    point.id = 'animation-point';
    return point;
  }

  function pa_createPoligon(shape) {
    let poligon = document.createElementNS(
      'http://www.w3.org/2000/svg',
      'polygon'
    );
    let points = shape.points.join(' ');
    points += ' ' + pa_getPointRelativePosition();
    poligon.setAttribute('points', points);
    poligon.setAttribute('style', `fill: ${shape.color}`);
    return poligon;
  }

  function pa_updatePoligonShapes() {
    pa_poligonShapes.forEach((poligonShape, index) => {
      let points = pa_shapes[index].points.join(' ');
      points += ' ' + pa_getPointRelativePosition();
      poligonShape.setAttribute('points', points);
    });
  }

  function pa_createRandomColor() {
    return '#' + Math.floor(Math.random() * 16777215).toString(16);
  }

  function pa_getMouseRelativePosition(e) {
    let headerRect = pa_headerEl.getBoundingClientRect();
    let pointRect = pa_animationPointEl.getBoundingClientRect();

    let pointCenterX = e.clientX - headerRect.left - pointRect.width / 2;
    let pointCenterY = e.clientY - headerRect.top - pointRect.height / 2;

    let pointXRelative = ((pointCenterX / headerRect.width) * 100).toFixed(2);
    let pointYRelative = ((pointCenterY / headerRect.height) * 100).toFixed(2);
    return [pointXRelative, pointYRelative];
  }

  function pa_getPointRelativePosition() {
    let headerRect = pa_headerEl.getBoundingClientRect();
    let pointRect = pa_animationPointEl.getBoundingClientRect();

    let pointCenterX = pointRect.left - headerRect.left + pointRect.width / 2;
    let pointCenterY = pointRect.top - headerRect.top + pointRect.height / 2;

    let pointXRelative = ((pointCenterX / headerRect.width) * 100).toFixed(2);
    let pointYRelative = ((pointCenterY / headerRect.height) * 100).toFixed(2);
    return [pointXRelative, pointYRelative];
  }

  function pa_getSnapPointRelativePosition() {
    let headerRect = pa_headerEl.getBoundingClientRect();
    let pointRect = pa_snapPointEl.getBoundingClientRect();

    let pointCenterX = pointRect.left - headerRect.left;
    let pointCenterY = pointRect.top - headerRect.top;

    let pointXRelative = ((pointCenterX / headerRect.width) * 100).toFixed(2);
    let pointYRelative = ((pointCenterY / headerRect.height) * 100).toFixed(2);
    return [pointXRelative, pointYRelative];
  }

  function pa_followMouse(e) {
    pa_snapAnimate = false;
    let relativePosition = pa_getMouseRelativePosition(e);
    pa_animationPointEl.style.left = relativePosition[0] + '%';
    pa_animationPointEl.style.top = relativePosition[1] + '%';
    pa_updatePoligonShapes();
  }
}
