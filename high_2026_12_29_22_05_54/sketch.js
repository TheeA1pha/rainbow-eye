let i = 10;
let open = true;
let myx = 250;
let myy = 250;
let current = 0;
let balck = [0, 0, 0];
let pink = [250, 85, 148];
let yellow = [250, 199, 47];
let ble = [32, 140, 247];
let gren = [118, 245, 83];

let colours = [balck, pink, yellow, ble, gren];

function setup() {
  createCanvas(500, 500);
}

function draw() {
  background(colours[current]);

  if (open) {
    i += 5;
    if (i >= 300) {
      i = 300;
      open = false;
    }
  } else {
    i -= 10;
    if (i <= 10) {
      i = 10;
      open = true;
      current = (current + 1) % colours.length;
    }
  }
  noStroke();
  fill(255);
  ellipse(250,250, 600, i);
  let lim=createVector(myx, i)
  let cirlim=createVector(myx,myy)
  let eyemax=250-(i/2)
  let eyemin=250+(i/2)
  if (mouseX<500){
    myx=mouseX; 
  }
  if (myy<eyemax || myy>eyemin){
    if (myy<eyemax){
      myy=eyemax
    }
    else{
      myy=eyemin
    }
  }
  else{
    myy=mouseY   
  } 
  fill(colours[current]);
  circle(myx, myy, 100);
}
function mousePressed(){
  current = (current + 1) % colours.length;
}





 