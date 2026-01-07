function setup() {
  createCanvas(800, 800);
  background(220);
  angleMode(DEGREES);
}

function polarToCartesianX(r, angle){
  return width / 2 + r * cos(angle);
}

function polarToCartesianY(r, angle) {
  return height / 2 - r * sin(angle);
}



function draw() {
  let r = 50;
  let angle = 40;

  line(0, height / 2, width, height / 2)
  line(width / 2, 0, width / 2, height)
  
  let x = polarToCartesianX(r, angle);
  let y = polarToCartesianY(r, angle);

  circle(x, y, 10);
}
