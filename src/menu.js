

export function menuTab(){
     //Container-Title
    const content = document.querySelector("#content");
    const containerTitle = document.createElement("div");
    containerTitle.classList.add("container-title");
    content.appendChild(containerTitle);
    //Title
    const h1 = document.createElement("h1");
    h1.innerText = "MENU";
    containerTitle.appendChild(h1);


    //Container-Body1
    const containerBodyOne = document.createElement("div");
    containerBodyOne.classList.add("container-body-one");
    content.appendChild(containerBodyOne);
    //Body1
    const parOne = document.createElement("p");
    parOne.innerText = "orbi ligula eros, dignissim vitae cursus eget, fermentum sit amet magna. In eu finibus dui. Suspendisse potenti. Sed dictum vestibulum enim sit amet varius. Curabitur gravida iaculis quam hendrerit scelerisque. Ut in nulla eget mauris rhoncus sagittis vitae a nisl. Pellentesque a sapien lorem. Maecenas interdum sed dolor quis cursus. Mauris posuere egestas magna id rutrum.";
    containerBodyOne.appendChild(parOne);


    //Container-Body2
    const containerBodyTwo = document.createElement("div");
    containerBodyTwo.classList.add("container-body-two");
    content.appendChild(containerBodyTwo);

    //Body2
    const parTwo = document.createElement("p");
    parTwo.innerText = "nteger quam urna, venenatis et volutpat dictum, sollicitudin ac justo. Nulla pharetra convallis magna ut eleifend. Pellentesque id tempor nunc, non luctus velit. Fu";
    containerBodyTwo.appendChild(parTwo);

    //Container-Body3
    const containerBodyThree = document.createElement("div");
    containerBodyThree.classList.add("container-body-three");
    content.appendChild(containerBodyThree);

    //Body3
    const parThree = document.createElement("p");
    parThree.innerText = "sque sem placerat eu. Integer pharetra lacus odio, eget feugiat tellus pellentesque luctus. Nullam pulvinar mollis fringilla. Quisque venenatis ullamcorper facilisis. Praesent ac orci iaculis, semper ipsum id, vestibulum ligula. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Sed pulvinar arcu vel gravida sagittis.";
    containerBodyThree.appendChild(parThree);

}