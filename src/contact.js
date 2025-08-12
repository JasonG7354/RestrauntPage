

export function contact(){
     //Container-Title
    const content = document.querySelector("#content");
    const containerTitle = document.createElement("div");
    containerTitle.classList.add("container-title");
    content.appendChild(containerTitle);
    //Title
    const h1 = document.createElement("h1");
    h1.innerText = "Contact";
    containerTitle.appendChild(h1);


    //Container-Body1
    const containerBodyOne = document.createElement("div");
    containerBodyOne.classList.add("container-body-one");
    content.appendChild(containerBodyOne);
    //Body1
    const parOne = document.createElement("p");
    parOne.innerText = "re ligula ullamcorper sit amet. Vestibulum ac lobortis felis. Aenean tincidunt hendrerit viverra. Cras accumsan nisi ac vestibulum viverra. Cras posuere eros in purus varius accumsan et et nisi. Morbi turpis lorem, sagittis vel eleifend sit amet, consectetur in quam. Donec efficitur mollis arcu id fringilla.";
    containerBodyOne.appendChild(parOne);


    //Container-Body2
    const containerBodyTwo = document.createElement("div");
    containerBodyTwo.classList.add("container-body-two");
    content.appendChild(containerBodyTwo);

    //Body2
    const parTwo = document.createElement("p");
    parTwo.innerText = "mentum rhoncus, enim orci mattis justo, quis pretium ipsum nulla eu sem. Proin sit amet sem eu massa fermentum finibus. Ut augue odio, finibus a imperdiet id, dignissim eget enim.";
    containerBodyTwo.appendChild(parTwo);

    //Container-Body3
    const containerBodyThree = document.createElement("div");
    containerBodyThree.classList.add("container-body-three");
    content.appendChild(containerBodyThree);

    //Body3
    const parThree = document.createElement("p");
    parThree.innerText = "Integer porttitor id enim non molestie. Cras maximus, dolor eget cursus aliquet, turpis ex molestie tortor, in fermentum tellus ex a dolor. Maecenas scelerisque ante arcu, sit amet aliquet eros ullamcorper ac. ";
    containerBodyThree.appendChild(parThree);
}