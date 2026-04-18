//ELDER IVAN ARGUETA SID 1938847
class Smiley extends Phaser.Scene {
    constructor() {
        super("smileyScene");
        this.my = {sprite: {}}; // Create an object to hold sprite bindings
// Create variables to hold constant values for sprite locations
        this.bodyX = 400;
        this.bodyY = 350;
// Define the locations of the smile and hands relative to the
// main body location. This way, if we change the main body
// location, the other values update too.
        this.smileX = this.bodyX;
        this.smileY = this.bodyY + 20;
        this.leftHandX = this.bodyX - 125;
        this.lefthandY = this.bodyY + 20;
        this.rightHandX = this.bodyX + 125;
        this.rightHandY = this.bodyY + 20;
        this.counter = 0;
        this.smileType = 'Smile';
        this.handType = 'HandOpen';
    }

// Use preload to load art and sound assets before the scene starts running.
    preload() {
// Assets from Kenny Assets pack "Shape Characters"
// https://kenney.nl/assets/shape-characters
        this.load.setPath("./assets/");
// body
        this.load.image("yellowBody", "yellow_body_squircle.png");
// smiles
        this.load.image("smile", "face_a.png");
        this.load.image("smileDimple", "face_c.png");
// hands
        this.load.image("handOpen", "hand_yellow_open.png");
        this.load.image("peace", "hand_yellow_peace.png");
// update instruction text
        document.getElementById('description').innerHTML = '<h2>Smiley.js</h2>'
    }

    create() {
        let my = this.my; // create an alias to this.my for readability
// Create the main body sprite
        my.sprite.body = this.add.sprite(this.bodyX, this.bodyY, "yellowBody");
// Create the two sprites, one for each type of smile
        my.sprite.smile = this.add.sprite(this.smileX, this.smileY, "smile");
        my.sprite.dimple = this.add.sprite(this.smileX, this.smileY,
            "smileDimple");
// Create the sprite for the left and right hands
        my.sprite.leftOpenHand = this.add.sprite(this.leftHandX, this.lefthandY,
            "handOpen");
        my.sprite.leftOpenHand.flipX = true; // flip sprite to have thumb on
        correct
        side
        my.sprite.rightOpenHand = this.add.sprite(this.rightHandX, this.rightHandY,
            "handOpen");
        my.sprite.rightPeace = this.add.sprite(this.rightHandX, this.rightHandY,
            "peace");
// Since sprites are visible when created and we only want one smile to be
        shown
// at a time, make the "dimple" smile not visible to start.
        my.sprite.dimple.visible = false;
        my.sprite.rightPeace.visible = false
// ACCESS FUNCTIONS FROM PHASER
        this.pKey = this.input.keyboard.addKey('P');
        this.dKey = this.input.keyboard.addKey('D');
        this.sKey = this.input.keyboard.addKey('S');
//EVENT HANDLER FOR DIMPLE
        this.dKey.on('down', () => {
            console.log("D was press, showing dimple")
            my.sprite.smile.visible = false;
            my.sprite.dimple.visible = true;
        });
//EVENT HANDLER FOR SMILE
        this.sKey.on('down', () => {
            console.log("S was pressed, showing smile")
            my.sprite.dimple.visible = false;
            my.sprite.smile.visible = true;
        });
    }

    update() {
        let my = this.my; // create an alias to this.my for readability
// Since update is called multiple times/second, this.counter acts like
// a timer, increasing once per clock tick
//
//(POLLING)
// on every frame check if pHey is down
        if (this.pKey.isDown) { // if true (down)
            console.log("P is pressed showing peace sign");
// Show this
            my.sprite.rightPeace.visible = true;
            my.sprite.rightOpenHand.visible = false;
        } else { // if false
//show this
            console.log("P is NOT pressed showing regular hand");
            my.sprite.rightPeace.visible = false;
            my.sprite.rightOpenHand.visible = true;
        }
// switch (this.smileType) {
// case "Smile":
// // Currently a regular smile, so change to dimple smile
// this.smileType = "Dimple";
// my.sprite.smile.visible = false;
// my.sprite.dimple.visible = true;
// my.sprite.rightPeace.visible = true;
// my.sprite.rightOpenHand.visible = false;
// break;
// case "Dimple":
// // Currently a dimple smile, so change to regular smile
// this.smileType = "Smile";
// my.sprite.dimple.visible = false;
// my.sprite.smile.visible = true;
// my.sprite.rightPeace.visible = false;
// my.sprite.rightOpenHand.visible = true;
// break;
// default:
// console.log("Error: unknown smile");
// }
    }
}
