
export function navBar(){
    const nav = document.querySelector("nav");
    const buttons = [...document.querySelectorAll("button")];
    buttons[0].innerText = "Home";
    buttons[1].innerText = "Menu";
    buttons[2].innerText = "Contact";
}