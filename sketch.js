let ballArray = [];
let state = "game";
let timeSurvived = 0;

function setup(){
    createCanvas(400, 400);

    let newBall = new Ball(200, 200, random(1,5), random(1,5));
    ballArray.push(newBall);
}

function draw(){
    background(0);

    if (state == "game") {
        for(let i = 0; i < ballArray.length; i++){
            ballArray[i].draw();
            ballArray[i].checkWallCollision();
            ballArray[i].move();
            
            let distance = dist(ballArray[i].x, ballArray[i].y, mouseX, mouseY);
            if(distance < 35){
                state = "end";
                timeSurvived = Math.floor(millis() / 1000);
            }
        }   
        fill(0, 255, 0);
        noStroke();
        ellipse(mouseX, mouseY, 20, 20);
    }

    if(state == "end"){
        background(0);
        textAlign(CENTER);
        stroke(255);
        fill(255);
        textSize(20);
        text("Game Over", 200, 200);
        text("You Survived for " + timeSurvived + " seconds", 200, 240);
    }
}

class Ball {
    constructor(x, y, xSpeed, ySpeed){
        this.x = x;
        this.y = y;
        this.xSpeed = xSpeed;
        this.ySpeed = ySpeed;
        this.bounces = 0;
        this.hasMadeBall = false;
    }

    draw(){
        fill(255);
        ellipse(this.x, this.y, 50, 50);
    }

    checkWallCollision() {
        let radius = 25;

        if (this.x > width - radius) {
            this.x = width - radius; 
            this.xSpeed = -this.xSpeed;
            this.bounces++;
        } else if (this.x < radius) {
            this.x = radius;
            this.xSpeed = -this.xSpeed;
            this.bounces++;
        }

        if (this.y > height - radius) {
            this.y = height - radius; 
            this.ySpeed = -this.ySpeed;
            this.bounces++;
        } else if (this.y < radius) {
            this.y = radius;
            this.ySpeed = -this.ySpeed;
            this.bounces++;
        }

        if (this.bounces >= 10 && !this.hasMadeBall) {
            let newBall = new Ball(this.x, this.y, random(1,5), random(1,5));
            ballArray.push(newBall);
            this.hasMadeBall = true;
        }
    }

    move(){
        this.x += this.xSpeed;
        this.y += this.ySpeed;
    }
}