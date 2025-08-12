
export function homeTab(){
    //Container-Title
    const content = document.querySelector("#content");
    const containerTitle = document.createElement("div");
    containerTitle.classList.add("container-title");
    content.appendChild(containerTitle);
    //Title
    const h1 = document.createElement("h1");
    h1.innerText = "Cafe Con Pan";
    containerTitle.appendChild(h1);


    //Container-Body1
    const containerBodyOne = document.createElement("div");
    containerBodyOne.classList.add("container-body-one");
    content.appendChild(containerBodyOne);
    //Body1
    const parOne = document.createElement("p");
    parOne.innerText = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec malesuada nunc enim, vel euismod nulla lacinia non. Donec a maximus quam. Curabitur dignissim malesuada ligula vitae venenatis. Curabitur fermentum porta finibus. Vivamus ipsum quam, vulputate in justo pretium, eleifend dignissim lectus. Nam non bibendum felis, tristique scelerisque nulla. Ut cursus enim a lorem convallis, quis facilisis dui tempor.";
    containerBodyOne.appendChild(parOne);


    //Container-Body2
    const containerBodyTwo = document.createElement("div");
    containerBodyTwo.classList.add("container-body-two");
    content.appendChild(containerBodyTwo);

    //Body2
    const parTwo = document.createElement("p");
    parTwo.innerText = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec malesuada nunc enim, vel euismod nulla lacinia non. Donec a maximus quam. Curabitur dignissim malesuada ligula vitae venenatis. Curabitur fermentum porta finibus. Vivamus ipsum quam, vulputate in justo pretium, eleifend dignissim lectus. Nam non bibendum felis, tristique scelerisque nulla. Ut cursus enim a lorem convallis, quis facilisis dui tempor.";
    containerBodyTwo.appendChild(parTwo);

    //Container-Body3
    const containerBodyThree = document.createElement("div");
    containerBodyThree.classList.add("container-body-three");
    content.appendChild(containerBodyThree);

    //Body3
    const parThree = document.createElement("p");
    parThree.innerText = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec malesuada nunc enim, vel euismod nulla lacinia non. Donec a maximus quam. Curabitur dignissim malesuada ligula vitae venenatis. Curabitur fermentum porta finibus. Vivamus ipsum quam, vulputate in justo pretium, eleifend dignissim lectus. Nam non bibendum felis, tristique scelerisque nulla. Ut cursus enim a lorem convallis, quis facilisis dui tempor.";
    containerBodyThree.appendChild(parThree);
    


}
