timer = 60; // timer starts at 60 

//background 
let bg;

// tom cursor 
let img;

// jerry image
let jerryrunning;
// starting jerry coordinates  
let jerryX = 100;
let jerryY = 100;
let lastmove = 0;

// mission passed (win) screen 
let win;
let MP;
let snoop;

// lose screen
let lose;
let wasted;
let son;
let jerrylaugh;

let score = 0; // score starts at 0

// audio played when user wins/ 
let winsound;
// loses
let laugh;
// let carhorn; 

function preload() {

  bg = loadImage('assets/bg.jpg');
  img = loadImage('assets/tomcursor.png');
  jerryrunning = loadImage('assets/jerryrunning.png');
  win = loadImage('assets/gta-bg.jpg');
  MP = loadImage('assets/mission-passed.png');
  tom = loadImage('assets/tom-win.png');
  snoop = createImg('assets/snoop.gif');
  snoop.hide(); // prevents snoop from appearing too early
  winsound = loadSound('assets/gta-win-sound.mp3');
  lose = loadImage('assets/lose-bg.jpg');
  wasted = loadImage('assets/wasted.png');
  son = loadImage('assets/son-jerry.jpeg');
  jerrylaugh = createImg('assets/laughing-jerry.gif');
  jerrylaugh.hide(); // prevents jerry from appearing too early
  laugh = loadSound('assets/laugh.mp3');
  // carhorn = loadSound('assets/carhorn.mp3');
}

async function setup() {

  createCanvas(windowWidth, windowHeight);

  // tom cursor 
  noCursor();
  ImageMode(CENTER);// capital i because when lowercase, won't stop drawing, keeps it single image


  // jerry, makes coordinates base off of middle of image instead of top left corner 
  imageMode(CENTER);

  // plays loaded audio on web 
  winsound.play();
  laugh.play();
  // carhorn.play;
}

function draw() {

  background(bg);

  // text to display timer, text colour, x y positions
  textSize(50);
  textFont('Trebuchet MS'); // matches index page font
  fill(255, 255, 0); // colour to match index page
  text(timer, windowWidth / 2, 60); // timer appears in middle of x screen distance, 60 pixels downward
  if (frameCount % 60 == 0 && timer > 0) {
    timer--;
  }
  // once every second, if timer is above 0, minus one from timer value- countdown. 

  // jerry randomised position
  if (millis() - lastmove > 1000) {
    // if amount of time passed is greater than the interval (1000), trigger conditional statement- new random jerry position
    // i.e. jerry will always generate new coordinates after one second (1000ms)
    jerryX = random(10, 1200);
    jerryY = random(10, 600);
    lastmove = millis(); // restarts countdown 
  }
  // jerry img, placeholder for jerry, coordinates, img size
  image(jerryrunning, jerryX, jerryY, 150, 100);

  // tom cursor, mouse coordinates and img size
  image(img, mouseX, mouseY, 150, 150);

  // text to display 'Score' + score func, x and y positions 
  textSize(50);
  fill(255, 255, 0);
  text("Score:" + score, 1200, 60);



  // when timer hits 0 AND score is more than/equal to 30, display mission passed (win) screen
  if (timer == 0 && score >= 30) {

    background(win);

    // mission passed png, img coordinates 
    image(MP, 580, 25);

    // tom collage, coordinates, size
    image(tom, 850, 250, 300, 400);

    // snoop dogg dancing gif, only appears when user wins, gif coordinates 
    snoop.show();
    snoop.position(400, 200);

    winsound.loop();
    winsound.amp(1); // volume 
    winsound.smooth(0.5); // averages values of amplitude analysis for less jumpy output 

  }

  // when timer hits 0 AND score is less than 30, display lose screen
  if (timer == 0 && score < 30) {

    background(lose);

    // wasted img, position/coordinates and size
    image(wasted, 550, 100, 400, 200)

    // son-jerry img, position/coordinates and size
    image(son, 45, 20, 225, 225)

    // jerry laughing gif, only appears when user loses, gif coordinates, size 
    jerrylaugh.show();
    jerrylaugh.position(1150, 540);
    jerrylaugh.size(150, 150);

    laugh.amp(1);
    laugh.loop();
    laugh.smooth(0.5);

    //carhorn.amp(1);
    // delays second audio by 500 milliseconds 
    // setTimeout(() => carhorn.loop(), 500);
    // carhorn.smooth(0.5);

  }

}


function mousePressed() {

  let d = dist(mouseX, mouseY, jerryX, jerryY);

  if (d < 50) { // when mouse is less than 50 pixels within range of jerry's coordinates

    score = score + 1; // everytime jerry is clicked, add 1 to score

  }
}












