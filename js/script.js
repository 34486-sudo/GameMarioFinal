let board;
let boardWidth = 800;
let boardHeight = 300;
let context;

let playerWidth = 85;
let playerHeight = 85;
let playerX = 50;
let playerY = 215;
let playerImg;
let player = {
    x:playerX,
    y:playerY,
    width:playerWidth,
    height:playerHeight
}
let gameover = false;
let score = 0;
let time = 0;
let maxTime = 60;
let lives = 3;

let boxImg;
let boxWidth = 40;
let boxHeight = 80;
let boxX=700;
let boxY= 220;

let boxesArray = [];
let boxSpeed = -3;

let velocityY = 0;
let g = 0.25;
let SpawnImg = 2000;
let minSpawnTime = 1000;
let maxSpawnTime = 3000;

let backgroundSound;
let jumpSound;
let gameoverSound;

console.log(player);

window.onload = function(){
    board = document.getElementById('board');
    board.height = boardHeight;
    board.width = boardWidth;
    context = board.getContext("2d")

    playerImg = new Image();
    playerImg.src = "images/main.png";
    playerImg.onload = function(){
        context.drawImage(playerImg,player.x,player.y,player.width,player.height);
    }

    requestAnimationFrame(update);

    document.addEventListener("keydown",movePlayer);
    boxImg = new Image();
    boxImg.src = "images/a3.png"
    backgroundSound = new Audio("sounds/bgMusic.mp3");
    jumpSound = new Audio("sounds/jump.mp3");
    gameoverSound = new Audio("sounds/death.mp3");
    
    backgroundSound.play();
    backgroundSound.loop = true;

    backgroundSound.volume = 0.3;
    jumpSound.volume = 0.1;
    gameoverSound.volume = 0.7;
    randomSpawnBox();
}

function update(){
    requestAnimationFrame(update);

    if(gameover){
        return;
    }

    context.clearRect(0,0,board.width,board.height);
    velocityY += g;

    player.y = Math.min(player.y + velocityY,playerY);
    context.drawImage(playerImg,player.x,player.y,player.width,player.height);

    for(let i = 0 ; i < boxesArray.length ; i++){
        let box = boxesArray[i];
        box.x += boxSpeed;
        context.drawImage(box.img,box.x,box.y,box.width,box.height)

        if(onCollision(player,box)){
            if(onCollision(player,box)){
                loseLife();
                boxesArray.splice(i,1);
                if(lives<=0){
                    gameover = true;
                    backgroundSound.pause();

                    gameoverSound.currentTime = 0;
                    gameoverSound.play();
                    context.font = "normal bold 40px Arial";
                    context.textAlign = "center";
                    context.fillText("Game Over!",boardWidth/2,boardHeight/2);
                    context.font = "normal bold 30px Arial";
                    context.fillText("Score :"+(score+1),boardWidth/2,200);
                }
            }
        }
    }

    score++;
    context.font = "normal bold 20px Arial";
    context.textAlign = "left";
    context.fillText("Score :" + score,0,30);
    context.font = "normal bold 20px Arial";
    context.textAlign = "center";
    context.fillText(
        "Lives : " + lives,
        boardWidth / 2,
        30
    );

    time += 0.01;
    context.font = "normal bold 20px Arial";
    context.textAlign = "right";
    context.fillText("Time :" + (time.toFixed(2)),765,30);

    boxSpeed += -0.002;

    if(time>=maxTime){
        gameover = true;
        backgroundSound.pause();

        gameoverSound.currentTime = 0;
        gameoverSound.play();
        context.font = "normal bold 40px Arial";
        context.textAlign = "center";
        context.fillText("Game Over!",boardWidth/2,boardHeight/2);
        context.font = "normal bold 30px Arial";
        context.fillText("Score :"+(score+1),boardWidth/2,200);
    }
}

function movePlayer(e){
    if(gameover){
        return;
    }

    if(e.code == "Space" && player.y == playerY){
        velocityY = -10;
        jumpSound.currentTime = 0;
        jumpSound.play();
    }
}

function createBox(){
    if(gameover){
        return;
    }
    let box = {
        img:boxImg,
        x:boxX,
        y:boxY,
        width:boxWidth,
        height:boxHeight
    }
    boxesArray.push(box);
    if(boxesArray.length > 5){
        boxesArray.shift();
    }
}
function onCollision(obj1,obj2){
    return obj1.x < (obj2.x + obj2.width) &&
        (obj1.x + obj1.width) > obj2.x
        &&
        obj1.y < (obj2.y + obj2.height) &&
        (obj1.y + obj1.height) > obj2.y
}

function restart(){
    location.reload();
}

function randomSpawnBox(){
    if(gameover){
        return;
    }
    let randomTime =
        Math.floor(
            Math.random() *
            (maxSpawnTime - minSpawnTime + 1)
        ) + minSpawnTime;
    SpawnImg = randomTime;

    console.log(
        "Next box in: " +
        (randomTime / 1000).toFixed(2) +
        " seconds"
    );

    setTimeout(function(){
        if(gameover){
            return;
        }
        createBox();
        randomSpawnBox();
    }, randomTime);
}

function loseLife(){
    lives--;
    console.log(
        "Lives remaining : " + lives
    );
    if(lives > 0){
        player.y = playerY;
        velocityY = 0;
        boxesArray = [];

    }

}