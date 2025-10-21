// Variáveis da bolinha:
let xBall = 300;
let yBall = 200;
let dBall = 20;
let rBall = dBall/2;
let leftBall = xBall - rBall;
let upperBall = yBall - rBall;
let lowerBall = yBall + rBall;

//Variáveis da raquete do Jogador:
let xRacket = 5;
let yRacket = 150;
let langhtRacket = 7.5;
let heightRacket = 95;
let rightRacket = xRacket + langhtRacket;
let upperRacket = yRacket;
let lowerRacket = yRacket + heightRacket;
let collideRacketBall = false;
let rangeError = 0;

//Variáveis da raquete do Oponente:
let xRacketEnemy = 587.5;
let yRacketEnemy = 150;

//Variáveis de velocidade da bolinha do Jogador:
let = speedXBall = 6;
let = speedYBall = 6;

//Variáveis de velocidade da bolinha do Oponente:
let = speedXBallEnemy = 6;
let = speedYBallEnemy = 6;

//Variáveis placar do jogo:
let pointsPlayer = 0;
let pointsEnemy = 0;

//Variáveis de sons do jogo:
let soundsRacket;
let soundsPoints;
let soundsTrack;

function setup() {
  createCanvas(600, 400);
  soundsTrack.loop();
}

function draw() {
  background(0); // Desenha/colore o background 
  ball(); //Desenha a bolinha
  racket(xRacket, yRacket); //Desenha a raquete do jogador
  racket(xRacketEnemy, yRacketEnemy); //Desenha a raquete do oponente
  motionBall(); //Movimenta a Bolinha
  ballStuck(); //Impossibilita de bolinha entrar na raquete
  //motionRacket(); //Movimenta a raquete do jogador
  //motionRacketEnemy(); //Movimenta a raquete do oponente
  motionRacketPlayer1(); //Movimenta a raquete do jogador 1 (W/S)
  motionRacketPlayer2(); //Movimenta a raquete do jogador 2 (Cima/Baixo)
  //racket_collide(); //Verifica Colisão da bolinha com a raquete
  racket_collideB(xRacket, yRacket); //Verifica Colisão da bolinha com a raquete do jogador
  racket_collideB(xRacketEnemy, yRacketEnemy); //Verifica Colisão da bolinha com a raquete do oponente
  edge_collide(); //Verifica Colisão da bolinha
  scoreboard(pointsPlayer, 150, 25); //Exibe placar do jogador
  scoreboard(pointsEnemy, 450, 25); //Exibe placar do oponente
  scorePoint(); //Calcula a quantidade de pontos
}

function ball() {
  circle(xBall, yBall, dBall);
}

function motionBall() {
  xBall += speedXBall;
  yBall += speedYBall;
}

function edge_collide() {
    if (xBall + rBall > width || xBall - rBall < 0){
    speedXBall *= -1;
  }
  
  if (yBall + rBall > height || yBall - rBall < 0){
    speedYBall *= -1;
  }
}

function racket(x, y) {
  fill(255, 165, 0);
  rect(x, y, langhtRacket, heightRacket)
}

function motionRacket() {
  if (keyIsDown(UP_ARROW)) {
    yRacket -= 7.5;
  }
  if (keyIsDown(DOWN_ARROW)) {
    yRacket += 7.5;
  }
  // Limita a movimentação da raquete para que ela não ultrapasse as bordas:
  yRacket = constrain(yRacket, 1, 304);
}

  
// Função que altera controle de movimento do jogador principal: 
function motionRacketPlayer1() {
  if (keyIsDown(87)) {
    yRacket -= 7.5;
  }
  if (keyIsDown(83)) {
    yRacket += 7.5;
  } 
  // Limita a movimentação da raquete para que ela não ultrapasse as bordas:
  yRacket = constrain(yRacket, 1, 304);
}

// Função que adiciona um segundo jogador: 
function motionRacketPlayer2() {
  if (keyIsDown(UP_ARROW)) {
    yRacketEnemy -= 7.5;
  }
  if (keyIsDown(DOWN_ARROW)) {
    yRacketEnemy += 7.5;
  }
  // Limita a movimentação da raquete para que ela não ultrapasse as bordas:
  yRacketEnemy = constrain(yRacketEnemy, 1, 304);
}
  
function motionRacketEnemy() {
  speedYBallEnemy = yBall - yRacketEnemy - langhtRacket/2 - 50;
  yRacketEnemy += speedYBallEnemy + rangeError;
  
  // Limita a movimentação da raquete para que ela não ultrapasse as bordas:
  yRacketEnemy = constrain(yRacketEnemy, 1, 304);
  
  //Calcula probabilidade de oponente errar:
  calculaChanceDeErrar(); 
} 

function calculaChanceDeErrar() {
  if (pointsEnemy >= pointsPlayer) {
    rangeError += 1
    if (rangeError >= 39){
    rangeError = 40
    }
  } else {
    rangeError -= 1
    if (rangeError <= 35){
    rangeError = 35
    }
  }
}

function ballStuck() {
    if (xBall + rBall < 0){
      console.log('A bolinha ficou presa!');
    xBall = 300;
    }
}

function racket_collide() {
  if (xBall - rBall < xRacket + langhtRacket &&
      yBall - rBall < yRacket + heightRacket && 
      yBall + rBall > yRacket){
    speedXBall *= -1;
    soundsRacket.play();
  }
}

function racket_collideB(x, y) {
    collideRacketBall = collideRectCircle(x, y, langhtRacket, heightRacket, xBall, yBall, rBall);
  if (collideRacketBall){
  speedXBall *= -1;
  soundsRacket.play();
  }
}

function scoreboard(points, xPoints, yPoints) {
  textAlign(CENTER);
  textSize(16);
  fill(color(255, 140, 0));
  stroke(255);
  rect(xPoints -20, yPoints -17, 40, 25);
  fill(255);
  text(points, xPoints, yPoints);
}

function scorePoint() {
  if (xBall > 593){
    pointsPlayer += 1;
    soundsPoints.play();
  }
  if (xBall < 7){
    pointsEnemy += 1;
    soundsPoints.play();
  }
}

function preload() {
  soundsTrack = loadSound("trilha.mp3");
  soundsPoints = loadSound("ponto.mp3");
  soundsRacket = loadSound("raquetada.mp3");
}