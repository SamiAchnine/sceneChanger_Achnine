const image = document.getElementById("image");
const text1 = document.getElementById("text1");
const text2 = document.getElementById("text2");
const buttonsDiv = document.getElementById("buttons");
let audio = new Audio(); // Vanilla JS constructor which a new HTMLAudioElement

class Scene {
    constructor(imagePath, text1, text2) {
        this.imagePath = imagePath;
        this.text1 = text1;
        this.text2 = text2;
        this.children = [];
    }

    // adds child nodes to scene
    setChildren(children){
        this.children = children;
    } 

    // clear buttons on the scene, and adds one button for each child node
    loadChildrenButtons() {
        buttonsDiv.innerHTML = "";
        for (let i = 0; i < this.children.length; i++){
            let newButton = document.createElement("button");
            newButton.textContent = "Option " + (i+1);

            // call exit scene FIRST
            newButton.addEventListener("click", () => this.exitScene());

            // because of annoying JS suckiness, you cannot simply pass this.children[i].renderScene
            // you need to use an arrow function so the reference to 'this' is not lost.

            newButton.addEventListener("click", () => this.children[i].renderScene());
            buttonsDiv.appendChild(newButton);
        }
    }
    
    // render scene on the screen
    renderScene() {
        image.src = this.imagePath;
        text1.textContent = this.text1;
        text2.textContent = this.text2;

        this.loadChildrenButtons();
    }

    // called once when a new button is clicked
    exitScene() {

    }
}

class MusicScene extends Scene {
    constructor(imagePath, text1, text2, audioPath) {
        super(imagePath, text1, text2);
        this.audioPath = audioPath;
    }
    renderScene() {
        super.renderScene();
        audio.src = this.audioPath;
        audio.play();
    }
    exitScene() {
        audio.pause();
    }
}

let rootScene = new Scene("./image1.webp", "test test test", "hello world");
let choiceA = new MusicScene("./image2.jpg", "test a", "test a again", "./Dreamy_20Flashback.mp3");
let choiceB = new MusicScene("./image3.jpg", "test b", "test b again", "./Investigations.mp3");

// add child nodes
rootScene.setChildren([choiceA, choiceB]);
choiceA.setChildren([rootScene, choiceB]);
choiceB.setChildren([choiceA, choiceB]);

rootScene.renderScene();