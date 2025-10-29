import Phaser from 'phaser'

const config = {
    width: 800,
    height: 600,
    backgroundColor: 0x000000,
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
const blockSize = 20

const tetrominos = {
    'I': [[1,1,1,1]],
    'O': [[1,1],[1,1]],
    'T': [[1,1,1],[0,1,0]],
    'S': [[0,1,1],[1,1,0]],
    'Z': [[1,1,0],[0,1,1]],
    'J': [[1,1,1],[0,0,1]],
    'L': [[1,1,1],[1,0,0]]
}

let piece = tetrominos['T']

function create() {
    const text = this.add.text(370, 50, 'Tetris',{
        font: '20px'
    })
    //cursors = this.input.keyboard.createCursorKeys()

    this.add.rectangle(400, 300, 200, 400, 0x7f7f7f)



}

function update() {
    for (let x = 0; x < piece.length; x++) {
        for (let y = 0; y < piece[x].length; y++){
            if(piece[x][y] === 1) {
                this.add.rectangle(400 + x * blockSize, 110 + y * blockSize, blockSize, blockSize, 0xffffff)
            }
        }
    }

}







const game = new Phaser.Game(config)