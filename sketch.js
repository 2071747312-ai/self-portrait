class Star{
  constructor(){ //星星属性
    this.x = random(20,width-20);
    this.y = random(20,height-20);
    //this.size = random(20,50);
    this.color0 = 204;
    this.toumingdu = random(0,150);
    this.colornow = this.color0;
    this.colorspeed = random(0.5,2);
    this.increasing = random([true,false]);
    this.increasingtoumingdu = random([true,false]);
  }

  update(){ 
    if(this.increasing){
    this.colornow += this.colorspeed;
      if(this.colornow > 255){
      this.increasing = false;
      }
    }
    else{
      this.colornow -= this.colorspeed;
        if(this.colornow <this.color0){
        this.increasing = true;
        }
    }

    if(this.increasingtoumingdu){ //透明度变化
    this.toumingdu ++;
      if(this.toumingdu > 150){
      this.increasingtoumingdu = false;
      }
    }
    else{
      this.toumingdu --;
        if(this.toumingdu <1){
        this.increasingtoumingdu = true;
        }
    }
  }

  display(){
    fill(255, this.colornow,0, this.toumingdu); 
    strokeWeight(0); 

    let outerRadius = 30; // 外顶点到中心的距离
    let innerRadius = 5; // 内顶点到中心的距离

    beginShape();
    for (let i = 0; i < 8; i++) { 
      let angle = TWO_PI / 8 * i - HALF_PI; 
      let radius = i % 2 === 0 ? outerRadius : innerRadius; 

      let sx = this.x + cos(angle) * radius;
      let sy = this.y + sin(angle) * radius;
      vertex(sx, sy);
    }
    endShape(CLOSE); // CLOSE 参数自动连接首尾顶点，闭合形状
  }
}


let colorspeed;
let stars = [];
let isButtonPressed = false; 
let buttonX = 10;
let buttonY = 10;
let buttonWidth = 100;
let buttonHeight = 30;
let sunImg;
let cloud1Img;
let cloud2Img;
let clouds = []; // 存储云朵位置和移动信息

function preload() {
  // 预加载图片
  sunImg = loadImage('sun.png');
  cloud1Img = loadImage('cloud1.png');
  cloud2Img = loadImage('cloud2.png');
}

function setup() {
  createCanvas(960, 540);
  for(let b=0; b<50; b++){ //存50颗星星的位置
    stars.push(new Star());
  }
  
  clouds.push({
    x: 150, 
    y: 80, 
    speed: 0.8, 
    rangeStart: 100, 
    rangeEnd: 250, 
    direction: 1, 
    img: cloud1Img 
  });
  
  clouds.push({
    x: 600,
    y: 250,
    speed: 0.5,
    rangeStart: 650,
    rangeEnd: 850,
    direction: -1,
    img: cloud2Img
  });
  
  clouds.push({
    x: 100,
    y: 320,
    speed: 0.6,
    rangeStart: 100,
    rangeEnd: 300,
    direction: 1,
    img: cloud1Img
  });
}

function draw() {
  if (isButtonPressed) {
    background(255); 
    drawSunImg();
    drawCloudsImg();
  } else {
    background(100, 0, 255); 
    for (let star of stars) {
      star.update();
      star.display();
    }
  }

  drawCharacter();
  drawButton();
}

function drawCharacter() {
  // 人物绘制部分
  noFill();
  stroke(0);
  strokeWeight(1);
  beginShape(); // 开始形状头发轮廓
  vertex(490,55); 
  bezierVertex(470,50,380,10,350,270); // 添加第一段贝塞尔曲线
  vertex(350,270);
  bezierVertex(343,355,370,350,390,430);
  endShape(); // 结束形状
  
  // 发丝
  bezier(355,280,350,350,380,350,390,420);
  bezier(360,298,360,350,385,360,390,420);
  bezier(590,260,600,350,560,330,580,465);
  bezier(480,70,460,55,400,80,375,200);
  bezier(470,90,450,88,430,80,395,160);
  bezier(500,65,550,60,590,150,590,230);
  bezier(500,100,560,95,575,200,580,230);
  bezier(495,50,580,40,610,150,610,260);
  bezier(490,55,460,40,450,35,415,65);
  bezier(495,50,500,40,550,35,570,60);
  
  // 脸
  fill(255,242,226,250);
  stroke(0);
  strokeWeight(1);
  ellipse(478, 270, 200, 300);
  
  // 耳朵
  bezier(578,268,630,230,635,312, 570, 335);
  bezier(378,255,350,230,340,300,385,325);
  
  // 脖子
  line(460, 420, 460, 470);
  line(530, 400, 530, 460);
  
  // 眼睛
  strokeWeight(0);
  fill(map(mouseX, 0, 960, 0, 255),0,255);
  circle(map(mouseX, 0, 960, 400, 420),260,30);
  circle(map(mouseX, 0, 960, 515, 535),260,30);

  // 眼镜
  noFill();
  stroke(0);
  strokeWeight(2);
  rect(370, 230, 80, 85,30);
  rect(485, 230, 80, 85,30);
  line(563, 250, 575, 240);
  line(565, 260, 577, 248);
  arc(472, 275, 80, 60, PI + PI/3.8,PI + HALF_PI+ PI/6 );
  arc(472, 310, 80, 100, PI/4, PI/2+PI/4 );
  
  // 眉毛
  strokeWeight(15);
  arc(435, 230, 100, 50, PI+PI/6.5, PI+PI/1.7 );
  arc(530, 230, 100, 45, PI+PI/5, PI+PI/1.4 );
  
  // 衣服
  strokeWeight(2);
  bezier(460, 450,380,480, 355, 520, 355, 540);
  bezier(530, 440,600,475, 635, 480, 660, 540);
  bezier(460, 450,400,500, 500, 550, 550, 450);
  bezier(460, 450,365,530, 520, 570, 560, 455);
  strokeWeight(1);
  bezier(625, 500,600,505, 600, 515, 590, 540);
  line(380, 530, 380, 540); 
}

function drawSunImg() {
  imageMode(CENTER);
  image(sunImg, 850, 80, 100, 100);
  imageMode(CORNER); 
}

function drawCloudsImg() {

  for (let cloud of clouds) {

    cloud.x += cloud.speed * cloud.direction;
    
    if (cloud.x >= cloud.rangeEnd) {
      cloud.x = cloud.rangeEnd;
      cloud.direction = -1;
    } else if (cloud.x <= cloud.rangeStart) {
      cloud.x = cloud.rangeStart;
      cloud.direction = 1; 
    }
    
    image(cloud.img, cloud.x, cloud.y, 100, 60); 
  }
}

// 绘制按钮
function drawButton() {
  if (mouseX > buttonX && mouseX < buttonX + buttonWidth &&
      mouseY > buttonY && mouseY < buttonY + buttonHeight) {
    fill(200, 200, 255); 
  } else {
    fill(220); 
  }
  
  stroke(100);
  strokeWeight(1);
  rect(buttonX, buttonY, buttonWidth, buttonHeight, 5);
  
  fill(0);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(14);
  text("切换背景", buttonX + buttonWidth/2, buttonY + buttonHeight/2);
}

function mousePressed() {
  if (mouseX > buttonX && mouseX < buttonX + buttonWidth &&
      mouseY > buttonY && mouseY < buttonY + buttonHeight) {
    isButtonPressed = !isButtonPressed;
  }
}