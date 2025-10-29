import Phaser from 'phaser'

const screenWidth = 800;
const screenHeight = 600;

const config = {
    width: screenWidth,
    height: screenHeight,
    backgroundColor: 0x00FF00,
    scene: {
        create,
        update
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: {y: 0},
            debug: false
        }
    }
}

const figureI = [[0,0],
                      [0,1],
                      [0,2],
                      [0,3]];
const figureO = [[0,0],
                      [0,1],
                      [1,0],
                      [1,1]];
const figureT = [[0,0],
                      [0,1],
                      [1,1],
                      [0,2]];
const figureS = [[0,0],
                      [0,1],
                      [1,1],
                      [1,2]];
const figureZ = [[1,0],
                      [1,1],
                      [0,1],
                      [0,2]];
const figureJ = [[1,0],
                      [1,1],
                      [1,2],
                      [0,2]];
const figureL = [[0,0],
                      [0,1],
                      [0,2],
                      [1,2]];


const blockSize = 20;
const wellBlockCountX = 10;
const wellBlockCountY = 20;

const wellWidth = blockSize * wellBlockCountX;
const wellHeight = blockSize * wellBlockCountY;
const startFigureX = screenWidth/2;
const startFigureY = screenHeight/2 - wellHeight/2;

let figurePositionX = 0;
let figurePositionY = 0;
let ctx = null;
let blockBody = null;
let figureBody = null;
let blockIsMoving = false;
let staticBloks = [];
let gameIsRunning = true;

let figure = figureS
let figureHeight = null;

let cursors

function create() {
    ctx = this;
    addWell(ctx);
    blockIsMoving = true;

    figurePositionX = 5;
    figurePositionY = 0;

    figureHeight = 0;
    //blockBody = addBlock(ctx, blockPositionX, blockPositionY);
    figureBody = addFigure(figure, startFigureX, startFigureY);

    setInterval(nextMove, 100);
    initStaticBloks();
}

function initStaticBloks(){
    for (let x = 0; x < wellBlockCountX; x++) {
        staticBloks[x] = [];
        for (let y = 0; y < wellBlockCountY; y++) {
            staticBloks[x][y] = 0;
        }
    }
}

function nextMove() {

    let canMoveDownFlag = true;
    for (let i = 0; i < 4; i++) {
        const blockX = figurePositionX + figure[i][0];
        const blockY = figurePositionY + figure[i][1];
        if (!canMoveDown(blockX, blockY)) {
            canMoveDownFlag = false;
            break;
        }
    }

    if(!canMoveDownFlag) {
        //staticBloks[figurePositionX][figurePositionY] = 1;

        for (let i = 0; i < 4; i++) {
            const blockX = figurePositionX + figure[i][0];
            const blockY = figurePositionY + figure[i][1];
            staticBloks[blockX][blockY] = 1;
        }


        if (!canPlaceNewBlock(figurePositionX, figureHeight)){
            ctx.add.text(250, 300, 'Game over', {
                font: '80px',
                //color: 0x00FF00
            })
            return;
        }

        figurePositionX = 5;
        figurePositionY = 0;
        figureBody = addFigure(figure, startFigureX, startFigureY);
        //blockBody = addBlock(ctx, blockPositionX, blockPositionY);

        return;
    }


    if(blockIsMoving) {
        figurePositionY += 1;
        for (let i = 0; i < 4; i++) {
            figureBody[i].y = getCellPositionY(figurePositionY + figure[i][1]);
            if (figureHeight < figure[i][1]){
                figureHeight = figure[i][1];
            }
        }
        //blockBody.y =
        // getCellPositionY(figurePositionY);
    }
}

function canPlaceNewBlock(x, y){
    return staticBloks[x][y] === 0;
}

function update() {
    cursors = this.input.keyboard.createCursorKeys()
    if(cursors.left.isDown) {
        figurePositionX -= 1;
        for (let i = 0; i < 4; i++) {
            figureBody[i].x = getCellPositionX(figurePositionX + figure[i][0]);
        }
    }else if(cursors.right.isDown) {
        figurePositionX += 1;
        for (let i = 0; i < 4; i++) {
            figureBody[i].x = getCellPositionX(figurePositionX + figure[i][0]);
        }
    }

}

function addFigure(type, X, Y) {
    let figure = [];
    for (let x = 0; x < type.length; x++) {
        const body = ctx.add.rectangle(X + type[x][0] * blockSize + blockSize/2, Y + type[x][1] * blockSize + blockSize/2, blockSize, blockSize, 0xffffff);
        figure.push(body);
    }
    return figure;
}

function canMoveDown(x, y) {
    for (let i = 0; i < 4; i++) {
        const blockX = x + figure[i][0];
        const blockY = y + figure[i][1];

        if (blockY === wellBlockCountY - 1) {
            return false;
        }

        if (existBlock(blockX, blockY + 1)) {
            return false;
        }

        return true;
    }
}

function existBlock(x, y) {
    return staticBloks[x][y] === 1;
}

function getCellPositionY(y) {
    return screenHeight/2 - wellHeight/2 + y * blockSize + blockSize/2;
}

function getCellPositionX(x) {
    return screenWidth/2 - wellWidth/2 + x * blockSize + blockSize/2;
}
function addWell(ctx){
    ctx.add.rectangle(screenWidth/2, screenHeight/2, wellWidth, wellHeight, 0x000000)

}

function addBlock(ctx, x, y) {
    return ctx.add.rectangle(screenWidth/2 - wellWidth/2 + x * blockSize + blockSize/2, screenHeight/2 - wellHeight/2 + y * blockSize + blockSize/2, blockSize, blockSize, 0xffffff)
}





const game = new Phaser.Game(config)