class MouseSmiley extends Phaser.Scene {
    constructor() {
        super("mouseSmiley");
        this.my = {sprite: {}}; // Create an object to hold sprite bindings
    }

    preload() {

    }

    create() {
          document.getElementById('description').innerHTML = '<h2>MouseSmiley.js</h2>'

          this.input.on('pointerdown', (pointer) => {
            console.log("Mouse was clicked");
            let body = this.add.sprite(pointer.x, pointer.y, "yellowBody");
            let smile = this.add.sprite(pointer.x, pointer.y + 20, "smile");
            let leftHand = this.add.sprite(pointer.x - 125, pointer.y + 20, "handOpen");
            leftHand.flipX = true;
            let rightHand = this.add.sprite(pointer.x + 125, pointer.y + 20, "handOpen");
            let rightPeace = this.add.sprite(pointer.x + 125, pointer.y + 20, "peace");
            rightPeace.visible = false;

            body.setInteractive();

            body.on('pointerover', () => {
                rightHand.visible = false;
                rightPeace.visible = true;
            });

            body.on('pointerout', () => {
                rightHand.visible = true;
                rightPeace.visible = false;
            });

          });


    }

    update() {
        
    }
}