const image = document.getElementById("image");
const text1 = document.getElementById("text1");
const text2 = document.getElementById("text2");
const buttonsDiv = document.getElementById("buttons");
// add audio functionality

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
}

let rootScene = new Scene("./image1.webp", "test test test", "hello world");
let choiceA = new Scene("./image2.jpg", "test a", "test a again");
let choiceB = new Scene("./image3.jpg", "test b", "test b again");

// add child nodes
rootScene.setChildren([choiceA, choiceB]);
choiceA.setChildren([rootScene, choiceB]);
choiceB.setChildren([choiceA, choiceB]);

rootScene.renderScene();