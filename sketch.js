let posX, posY,d;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
  
  posX = width/2
  posY = height/2
  d = 100
}

function draw() {background(245,86,153,96)
  stroke(227,87,79,89)
  strokeWeight(3)
  fill(227,139,79,89)
circle(posX,posY,d);
circle(posX,posY,d/2);
  stroke(227,79,126,89)
  strokeWeight(5);
  fill('purple')
rect(posX,posY,d/4)
posX = posX+0.2;
posY = posY-1;
// posX = posX+1 = +=1 same things

}
